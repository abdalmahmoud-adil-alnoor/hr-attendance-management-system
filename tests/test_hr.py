"""Tests. Developer: Abdalmahmoud Adil Alnoor Suliman."""
import os, sys, unittest
from pathlib import Path
from datetime import datetime, date, timedelta
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from hr.db import connect, init_db, seed_demo
from hr.service import HRService
from hr.payroll import calculate_payroll
from hr.auth import hash_password, verify_password

class HRTests(unittest.TestCase):
    def setUp(self):
        self.conn = connect(":memory:"); init_db(self.conn); seed_demo(self.conn)
        self.svc = HRService(self.conn)
        self.hr = self.svc.authenticate(self.svc.login("hr@demo.local","HrDemo123!")["token"])
        self.mgr = self.svc.authenticate(self.svc.login("manager@demo.local","ManagerDemo123!")["token"])
        self.emp = self.svc.authenticate(self.svc.login("employee@demo.local","EmployeeDemo123!")["token"])
    def test_seed_counts(self):
        self.assertEqual(len(self.svc.list_employees(self.hr)),18)
        self.assertEqual(len(self.svc.list_departments()),6)
        self.assertEqual(len(self.svc.list_shifts()),3)
    def test_demo_labels(self):
        self.assertTrue(all("Demo" in e["name_en"] for e in self.svc.list_employees(self.hr)))
    def test_login_roles(self):
        self.assertEqual(self.hr["role"],"hr_admin"); self.assertEqual(self.mgr["role"],"manager"); self.assertEqual(self.emp["role"],"employee")
    def test_bad_login(self):
        with self.assertRaises(PermissionError): self.svc.login("hr@demo.local","wrong-password")
    def test_password_hashing(self):
        h=hash_password("Secret123!"); self.assertNotIn("Secret123!",h); self.assertTrue(verify_password("Secret123!",h)); self.assertFalse(verify_password("nope",h))
    def test_short_password_rejected(self):
        with self.assertRaises(ValueError): hash_password("short")
    def test_logout_invalidates(self):
        token=self.svc.login("hr@demo.local","HrDemo123!")["token"]; self.svc.logout(token)
        with self.assertRaises(PermissionError): self.svc.authenticate(token)
    def test_employee_search(self):
        self.assertEqual(len(self.svc.list_employees(self.hr,search="Sara Demo")),1)
        self.assertGreaterEqual(len(self.svc.list_employees(self.hr,search="Data")),3)
    def test_department_filter(self):
        self.assertEqual(len(self.svc.list_employees(self.hr,department_id=3)),4)
    def test_employee_salary_privacy(self):
        rows=self.svc.list_employees(self.emp)
        others=[r for r in rows if r["id"]!=self.emp["employee_id"]]
        self.assertTrue(all(r["basic_salary"] is None for r in others))
    def test_create_employee_hr_only(self):
        with self.assertRaises(PermissionError):
            self.svc.create_employee(self.emp,{"name_en":"X Demo","email":"x@demo.local"})
        e=self.svc.create_employee(self.hr,{"name_en":"New Demo Person","name_ar":"شخص تجريبي جديد","email":"new@demo.local","department_id":3,"manager_id":6,"shift_id":2,"basic_salary":9000})
        self.assertEqual(e["name_en"],"New Demo Person")
        self.assertEqual(self.svc.login("new@demo.local","Welcome123!")["user"]["role"],"employee")
    def test_update_employee(self):
        e=self.svc.update_employee(self.hr,3,{"job_title_en":"Senior Data Analyst","basic_salary":14000})
        self.assertEqual(e["basic_salary"],14000)
    def test_create_department_and_shift(self):
        d=self.svc.create_department(self.hr,{"name_en":"Quality","name_ar":"الجودة","code":"qa","budget":1000}); self.assertEqual(d["code"],"QA")
        s=self.svc.create_shift(self.hr,{"name_en":"Night","name_ar":"ليلي","start_time":"22:00","end_time":"06:00"}); self.assertEqual(s["start_time"],"22:00")
    def test_org_chart(self):
        roots=self.svc.org_chart(); self.assertGreaterEqual(len(roots),5)
        self.assertTrue(any(r["children"] for r in roots))
    def test_assign_schedule(self):
        self.svc.assign_schedule(self.hr,{"employee_id":3,"shift_id":1})
        self.assertEqual(self.svc.get_employee(3)["shift_id"],1)
    def test_attendance_calc_grace(self):
        shift={"start_time":"09:00","end_time":"18:00","grace_minutes":15,"break_minutes":60}
        calc=self.svc.attendance_calc(shift,datetime(2026,12,21,9,10),datetime(2026,12,21,18,30))
        self.assertEqual(calc["late_minutes"],0); self.assertEqual(calc["overtime_minutes"],30); self.assertEqual(calc["worked_minutes"],500)
    def test_attendance_calc_late_and_early(self):
        shift={"start_time":"08:00","end_time":"17:00","grace_minutes":10,"break_minutes":60}
        calc=self.svc.attendance_calc(shift,datetime(2026,12,21,8,40),datetime(2026,12,21,16,30))
        self.assertEqual(calc["late_minutes"],30); self.assertEqual(calc["early_leave_minutes"],30); self.assertEqual(calc["status"],"late")
    def test_check_in_out_flow(self):
        rec=self.svc.check_in(self.emp,at="2026-12-21T09:20")
        self.assertEqual(rec["late_minutes"],5)
        with self.assertRaises(ValueError): self.svc.check_in(self.emp,at="2026-12-21T09:25")
        out=self.svc.check_out(self.emp,at="2026-12-21T18:45")
        self.assertEqual(out["overtime_minutes"],45); self.assertGreater(out["worked_minutes"],400)
        with self.assertRaises(ValueError): self.svc.check_out(self.emp,at="2026-12-21T19:00")
    def test_employee_cannot_check_in_for_other(self):
        with self.assertRaises(PermissionError): self.svc.check_in(self.emp,employee_id=7,at="2026-12-21T09:00")
    def test_attendance_visibility(self):
        rows=self.svc.list_attendance(self.emp); self.assertTrue(all(r["employee_id"]==3 for r in rows)); self.assertGreater(len(rows),5)
    def test_leave_working_days(self):
        # Sunday to Thursday is five working days in the demo calendar.
        self.assertEqual(self.svc.leave_days("2026-12-20","2026-12-24"),5)
        self.assertEqual(self.svc.leave_days("2026-12-25","2026-12-26"),0)
    def test_leave_create_and_approve_balance(self):
        before=self.svc.get_employee(3)["annual_leave_balance"]
        start=(date.today()+timedelta(days=40)).isoformat(); end=(date.today()+timedelta(days=42)).isoformat()
        req=self.svc.create_leave(self.emp,{"leave_type":"annual","start_date":start,"end_date":end,"days":3,"reason":"Demo"})
        mgr6=self.svc.authenticate(self.svc.login("demo6@demo.local","ManagerDemo123!")["token"])
        decided=self.svc.decide_leave(mgr6,req["id"],"approved")
        self.assertEqual(decided["status"],"approved")
        self.assertEqual(self.svc.get_employee(3)["annual_leave_balance"],before-3)
    def test_leave_reject_and_cancel(self):
        start=(date.today()+timedelta(days=50)).isoformat(); end=(date.today()+timedelta(days=51)).isoformat()
        req=self.svc.create_leave(self.emp,{"leave_type":"remote","start_date":start,"end_date":end,"days":2})
        self.assertEqual(self.svc.cancel_leave(self.emp,req["id"])["status"],"cancelled")
        req2=self.svc.create_leave(self.emp,{"leave_type":"remote","start_date":start,"end_date":end,"days":2})
        self.assertEqual(self.svc.decide_leave(self.hr,req2["id"],"rejected")["status"],"rejected")
    def test_leave_overlap_and_balance(self):
        with self.assertRaises(ValueError):
            self.svc.create_leave(self.emp,{"leave_type":"annual","start_date":(date.today()+timedelta(days=60)).isoformat(),"end_date":(date.today()+timedelta(days=90)).isoformat(),"days":99})
        pending=self.svc.list_leave(self.emp,status="pending")[0]
        with self.assertRaises(ValueError):
            self.svc.create_leave(self.emp,{"leave_type":"annual","start_date":pending["start_date"],"end_date":pending["end_date"],"days":1})
    def test_wrong_manager_cannot_approve(self):
        pending=[l for l in self.svc.list_leave(self.hr,status="pending") if l["employee_id"]==3][0]
        with self.assertRaises(PermissionError): self.svc.decide_leave(self.mgr,pending["id"],"approved")
    def test_payroll_calculation(self):
        p=calculate_payroll(10000).to_dict()
        self.assertEqual(p["housing"],2500); self.assertEqual(p["transport"],1000)
        self.assertAlmostEqual(p["gosi_like_employee"],1218.75,places=2)
        self.assertAlmostEqual(p["net"],12281.25,places=2)
    def test_payroll_overtime_late_unpaid(self):
        base=calculate_payroll(17600).to_dict()
        adj=calculate_payroll(17600,overtime_minutes=600,late_minutes=60,unpaid_leave_days=1).to_dict()
        self.assertGreater(adj["overtime_pay"],0); self.assertGreater(adj["late_deduction"],0); self.assertGreater(adj["unpaid_leave_deduction"],0)
        self.assertNotEqual(base["net"],adj["net"])
    def test_payroll_cap(self):
        p=calculate_payroll(100000,housing=0).to_dict()
        self.assertAlmostEqual(p["gosi_like_employee"],45000*0.0975,places=2)
    def test_payroll_preview_and_run(self):
        preview=self.svc.payroll_preview(3); self.assertIn("GOSI like",preview["note"]); self.assertGreater(preview["net"],0)
        result=self.svc.run_payroll(self.hr); self.assertEqual(result["count"],18); self.assertGreater(result["total_net"],0)
        self.assertEqual(len(self.svc.list_payroll(self.hr)),18)
    def test_payroll_visibility(self):
        self.svc.run_payroll(self.hr)
        self.assertEqual(len(self.svc.list_payroll(self.emp)),1)
        with self.assertRaises(PermissionError): self.svc.run_payroll(self.emp)
    def test_goals_flow(self):
        g=self.svc.create_goal(self.emp,{"title_en":"Learn forecasting","title_ar":"تعلم التنبؤ","progress":10})
        updated=self.svc.update_goal_progress(self.emp,g["id"],100)
        self.assertEqual(updated["status"],"completed")
    def test_reviews(self):
        with self.assertRaises(PermissionError): self.svc.create_review(self.emp,{"employee_id":3,"rating":5})
        r=self.svc.create_review(self.hr,{"employee_id":3,"rating":4.9,"period":"2026 Q3","summary":"Great demo"})
        self.assertEqual(r["rating"],4.9)
        with self.assertRaises(ValueError): self.svc.create_review(self.hr,{"employee_id":3,"rating":9})
    def test_announcements_documents_notifications(self):
        a=self.svc.create_announcement(self.hr,{"title_en":"Hello","title_ar":"مرحبا","body_en":"Demo"})
        self.assertEqual(a["title_en"],"Hello")
        d=self.svc.create_document(self.emp,{"title":"Certificate demo","doc_type":"education","file_name":"cert-demo.pdf"})
        self.assertEqual(d["employee_id"],3)
        notes=self.svc.list_notifications(self.emp); self.assertGreaterEqual(len(notes),1)
        self.svc.mark_notification_read(self.emp,notes[0]["id"])
    def test_analytics(self):
        a=self.svc.analytics()
        self.assertEqual(a["headcount"],18); self.assertGreater(a["attendance"]["rate"],80)
        self.assertEqual(len(a["departments"]),6); self.assertGreater(len(a["daily_attendance"]),5)
        self.assertGreater(a["payroll"]["net"],0); self.assertEqual(a["pending_leave"],3)
    def test_dashboard(self):
        d=self.svc.dashboard(self.hr)
        self.assertIn("analytics",d); self.assertGreaterEqual(len(d["announcements"]),1)
    def test_static_demo_files(self):
        root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        html=Path(root,"live-demo","index.html").read_text(encoding="utf-8")
        js=Path(root,"live-demo","app.js").read_text(encoding="utf-8")
        css=Path(root,"live-demo","style.css").read_text(encoding="utf-8")
        self.assertIn("Abdalmahmoud Adil Alnoor Suliman",html)
        self.assertIn("عبدالمحمود عادل النور سليمان",js)
        self.assertNotIn("http://",js); self.assertNotIn("https://",js)
        self.assertIn("localStorage",js); self.assertIn("rtl",css+js)
        self.assertNotIn("\u2014",js)

if __name__=="__main__": unittest.main(verbosity=2)
