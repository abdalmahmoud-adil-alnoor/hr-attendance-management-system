"""Business logic. Developer: Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان"""
from datetime import datetime, date, timedelta, time
from .auth import hash_password, verify_password, new_token, hash_token
from .payroll import calculate_payroll

ROLES = ("employee","manager","hr_admin")
LEAVE_TYPES = ("annual","sick","remote","unpaid","emergency","maternity","paternity")

def rows(cur): return [dict(r) for r in cur.fetchall()]
def one(cur):
    r = cur.fetchone(); return dict(r) if r else None
def now(): return datetime.now().isoformat(timespec="minutes")

class HRService:
    def __init__(self, conn): self.db = conn

    # Auth
    def login(self, email, password):
        u = one(self.db.execute("SELECT * FROM users WHERE email=? AND active=1", ((email or "").strip().lower(),)))
        if not u or not verify_password(password or "", u["password_hash"]):
            raise PermissionError("Invalid email or password")
        token = new_token()
        exp = (datetime.now()+timedelta(days=7)).isoformat(timespec="minutes")
        self.db.execute("INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)",(hash_token(token),u["id"],exp))
        self.db.commit()
        return {"token":token,"user":self.public_user(u)}
    def public_user(self,u):
        emp = self.get_employee(u["employee_id"]) if u.get("employee_id") else None
        return {"id":u["id"],"email":u["email"],"role":u["role"],"employee":emp}
    def authenticate(self, token):
        if not token: raise PermissionError("Authentication required")
        s = one(self.db.execute("SELECT * FROM sessions WHERE token_hash=?",(hash_token(token),)))
        if not s or s["expires_at"] < now(): raise PermissionError("Session expired")
        u = one(self.db.execute("SELECT * FROM users WHERE id=? AND active=1",(s["user_id"],)))
        if not u: raise PermissionError("User inactive")
        return u
    def logout(self, token):
        self.db.execute("DELETE FROM sessions WHERE token_hash=?",(hash_token(token),)); self.db.commit(); return {"ok":True}
    def require(self,user,*roles):
        if user["role"] not in roles: raise PermissionError("Insufficient permission")
    def can_view_employee(self,user,employee_id):
        if user["role"]=="hr_admin": return True
        if user["employee_id"]==employee_id: return True
        if user["role"]=="manager":
            e=self.get_employee(employee_id); return bool(e and e.get("manager_id")==user["employee_id"])
        return False

    # Directory
    def list_departments(self):
        return rows(self.db.execute("""SELECT d.*, COUNT(e.id) headcount, COALESCE(SUM(e.basic_salary),0) salary_total
            FROM departments d LEFT JOIN employees e ON e.department_id=d.id AND e.status='active' GROUP BY d.id ORDER BY d.id"""))
    def create_department(self,user,data):
        self.require(user,"hr_admin")
        cur=self.db.execute("INSERT INTO departments(name_en,name_ar,code,location,budget) VALUES(?,?,?,?,?)",
            (data["name_en"],data.get("name_ar",""),data["code"].upper(),data.get("location","Riyadh"),float(data.get("budget",0))))
        self.db.commit(); return one(self.db.execute("SELECT * FROM departments WHERE id=?",(cur.lastrowid,)))
    def list_shifts(self): return rows(self.db.execute("SELECT * FROM shifts ORDER BY start_time"))
    def create_shift(self,user,data):
        self.require(user,"hr_admin")
        cur=self.db.execute("INSERT INTO shifts(name_en,name_ar,start_time,end_time,grace_minutes,break_minutes,work_days) VALUES(?,?,?,?,?,?,?)",
            (data["name_en"],data.get("name_ar",""),data["start_time"],data["end_time"],int(data.get("grace_minutes",10)),int(data.get("break_minutes",60)),data.get("work_days","Sun,Mon,Tue,Wed,Thu")))
        self.db.commit(); return one(self.db.execute("SELECT * FROM shifts WHERE id=?",(cur.lastrowid,)))
    def list_employees(self,user=None,search="",department_id=None,status=None):
        q="""SELECT e.*, d.name_en department_en, d.name_ar department_ar, m.name_en manager_en, m.name_ar manager_ar,
             s.name_en shift_en, s.name_ar shift_ar, s.start_time, s.end_time
             FROM employees e LEFT JOIN departments d ON d.id=e.department_id
             LEFT JOIN employees m ON m.id=e.manager_id LEFT JOIN shifts s ON s.id=e.shift_id WHERE 1=1"""
        args=[]
        if search:
            q+=" AND (e.name_en LIKE ? OR e.name_ar LIKE ? OR e.email LIKE ? OR e.code LIKE ? OR e.job_title_en LIKE ?)"
            args += [f"%{search}%"]*5
        if department_id: q+=" AND e.department_id=?"; args.append(int(department_id))
        if status: q+=" AND e.status=?"; args.append(status)
        q+=" ORDER BY e.id"
        result=rows(self.db.execute(q,args))
        if user and user["role"]=="employee":
            # Directory is visible, salary fields are private.
            for e in result:
                if e["id"]!=user["employee_id"]:
                    for k in ("basic_salary","housing","transport","other_allowances","phone"): e[k]=None
        return result
    def get_employee(self,employee_id):
        return one(self.db.execute("""SELECT e.*, d.name_en department_en, d.name_ar department_ar, m.name_en manager_en, m.name_ar manager_ar,
            s.name_en shift_en, s.name_ar shift_ar, s.start_time, s.end_time, s.grace_minutes, s.break_minutes
            FROM employees e LEFT JOIN departments d ON d.id=e.department_id LEFT JOIN employees m ON m.id=e.manager_id
            LEFT JOIN shifts s ON s.id=e.shift_id WHERE e.id=?""",(employee_id,)))
    def create_employee(self,user,data):
        self.require(user,"hr_admin")
        role=data.get("role","employee")
        if role not in ROLES: raise ValueError("Invalid role")
        count=self.db.execute("SELECT COUNT(*) c FROM employees").fetchone()["c"]+1
        code=data.get("code") or f"EMP-{count:03d}"
        cur=self.db.execute("""INSERT INTO employees(code,name_en,name_ar,email,phone,job_title_en,job_title_ar,department_id,manager_id,shift_id,hire_date,status,basic_salary,housing,transport,other_allowances,location,is_demo)
            VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0)""",
            (code,data["name_en"],data.get("name_ar",""),data["email"].lower(),data.get("phone",""),data.get("job_title_en",""),data.get("job_title_ar",""),
             data.get("department_id"),data.get("manager_id"),data.get("shift_id",1),data.get("hire_date",date.today().isoformat()),data.get("status","active"),
             float(data.get("basic_salary",0)),data.get("housing"),data.get("transport"),float(data.get("other_allowances",0)),data.get("location","Riyadh")))
        emp_id=cur.lastrowid
        self.db.execute("INSERT INTO users(employee_id,email,password_hash,role) VALUES(?,?,?,?)",
                        (emp_id,data["email"].lower(),hash_password(data.get("password","Welcome123!")),role))
        self.notify(emp_id,"Welcome aboard","مرحبا بك في الفريق","Your HR account is ready.","حساب الموارد البشرية الخاص بك جاهز.","system")
        self.db.commit(); return self.get_employee(emp_id)
    def update_employee(self,user,employee_id,data):
        self.require(user,"hr_admin")
        allowed=["name_en","name_ar","phone","job_title_en","job_title_ar","department_id","manager_id","shift_id","status","basic_salary","housing","transport","other_allowances","location","annual_leave_balance"]
        sets=[f"{k}=?" for k in allowed if k in data]
        if not sets: raise ValueError("Nothing to update")
        self.db.execute(f"UPDATE employees SET {','.join(sets)} WHERE id=?",[data[k] for k in allowed if k in data]+[employee_id])
        self.db.commit(); return self.get_employee(employee_id)
    def org_chart(self):
        emps=self.list_employees()
        by_id={e["id"]:dict(e,children=[]) for e in emps}
        roots=[]
        for e in by_id.values():
            if e.get("manager_id") in by_id: by_id[e["manager_id"]]["children"].append(e)
            else: roots.append(e)
        return roots
    def assign_schedule(self,user,data):
        self.require(user,"hr_admin","manager")
        cur=self.db.execute("INSERT INTO schedules(employee_id,shift_id,start_date,end_date,note) VALUES(?,?,?,?,?)",
            (data["employee_id"],data["shift_id"],data.get("start_date",date.today().isoformat()),data.get("end_date"),data.get("note","")))
        self.db.execute("UPDATE employees SET shift_id=? WHERE id=?",(data["shift_id"],data["employee_id"]))
        self.db.commit(); return {"id":cur.lastrowid,**data}
    def list_schedules(self):
        return rows(self.db.execute("""SELECT sc.*, e.name_en, e.name_ar, s.name_en shift_en, s.name_ar shift_ar, s.start_time, s.end_time
            FROM schedules sc JOIN employees e ON e.id=sc.employee_id JOIN shifts s ON s.id=sc.shift_id ORDER BY sc.start_date DESC"""))

    # Attendance
    @staticmethod
    def attendance_calc(shift, check_in, check_out=None):
        d=check_in.date()
        sh,sm=map(int,shift["start_time"].split(":")); eh,em=map(int,shift["end_time"].split(":"))
        start=datetime.combine(d,time(sh,sm)); end=datetime.combine(d,time(eh,em))
        if end<=start: end+=timedelta(days=1)
        raw_late=max(0,int((check_in-start).total_seconds()//60))
        late=max(0,raw_late-int(shift.get("grace_minutes",10)))
        result={"late_minutes":late,"status":"late" if late else "present","overtime_minutes":0,"early_leave_minutes":0,"worked_minutes":0}
        if check_out:
            result["overtime_minutes"]=max(0,int((check_out-end).total_seconds()//60))
            result["early_leave_minutes"]=max(0,int((end-check_out).total_seconds()//60)) if check_out<end else 0
            result["worked_minutes"]=max(0,int((check_out-check_in).total_seconds()//60)-int(shift.get("break_minutes",60)))
        return result
    def check_in(self,user,employee_id=None,at=None,source="web"):
        employee_id=int(employee_id or user["employee_id"])
        if user["role"]=="employee" and employee_id!=user["employee_id"]: raise PermissionError("Employees can only check in for themselves")
        emp=self.get_employee(employee_id)
        if not emp: raise ValueError("Employee not found")
        moment=datetime.fromisoformat(at) if at else datetime.now().replace(second=0,microsecond=0)
        existing=one(self.db.execute("SELECT * FROM attendance WHERE employee_id=? AND work_date=?",(employee_id,moment.date().isoformat())))
        if existing and existing.get("check_in"): raise ValueError("Already checked in today")
        calc=self.attendance_calc(emp,moment)
        if existing:
            self.db.execute("UPDATE attendance SET check_in=?,status=?,late_minutes=?,source=? WHERE id=?",
                            (moment.isoformat(timespec="minutes"),calc["status"],calc["late_minutes"],source,existing["id"]))
            rid=existing["id"]
        else:
            cur=self.db.execute("INSERT INTO attendance(employee_id,work_date,check_in,status,late_minutes,source) VALUES(?,?,?,?,?,?)",
                                (employee_id,moment.date().isoformat(),moment.isoformat(timespec="minutes"),calc["status"],calc["late_minutes"],source))
            rid=cur.lastrowid
        self.db.commit(); return one(self.db.execute("SELECT * FROM attendance WHERE id=?",(rid,)))
    def check_out(self,user,employee_id=None,at=None):
        employee_id=int(employee_id or user["employee_id"])
        if user["role"]=="employee" and employee_id!=user["employee_id"]: raise PermissionError("Employees can only check out for themselves")
        moment=datetime.fromisoformat(at) if at else datetime.now().replace(second=0,microsecond=0)
        rec=one(self.db.execute("SELECT * FROM attendance WHERE employee_id=? AND work_date=?",(employee_id,moment.date().isoformat())))
        if not rec or not rec.get("check_in"): raise ValueError("Check in first")
        if rec.get("check_out"): raise ValueError("Already checked out today")
        emp=self.get_employee(employee_id)
        calc=self.attendance_calc(emp,datetime.fromisoformat(rec["check_in"]),moment)
        self.db.execute("UPDATE attendance SET check_out=?,overtime_minutes=?,early_leave_minutes=?,worked_minutes=? WHERE id=?",
                        (moment.isoformat(timespec="minutes"),calc["overtime_minutes"],calc["early_leave_minutes"],calc["worked_minutes"],rec["id"]))
        self.db.commit(); return one(self.db.execute("SELECT * FROM attendance WHERE id=?",(rec["id"],)))
    def list_attendance(self,user,employee_id=None,date_from=None,date_to=None,status=None):
        q="""SELECT a.*, e.name_en, e.name_ar, e.code, d.name_en department_en, d.name_ar department_ar
             FROM attendance a JOIN employees e ON e.id=a.employee_id LEFT JOIN departments d ON d.id=e.department_id WHERE 1=1"""
        args=[]
        if user["role"]=="employee": q+=" AND a.employee_id=?"; args.append(user["employee_id"])
        elif employee_id: q+=" AND a.employee_id=?"; args.append(int(employee_id))
        if date_from: q+=" AND a.work_date>=?"; args.append(date_from)
        if date_to: q+=" AND a.work_date<=?"; args.append(date_to)
        if status: q+=" AND a.status=?"; args.append(status)
        return rows(self.db.execute(q+" ORDER BY a.work_date DESC, e.name_en",args))

    # Leave
    @staticmethod
    def leave_days(start,end):
        s=date.fromisoformat(start); e=date.fromisoformat(end)
        if e<s: raise ValueError("End date must be after start date")
        days=0; d=s
        while d<=e:
            if d.weekday() not in (4,5): days+=1
            d+=timedelta(days=1)
        return days
    def create_leave(self,user,data):
        employee_id=int(data.get("employee_id") or user["employee_id"])
        if user["role"]=="employee" and employee_id!=user["employee_id"]: raise PermissionError("Employees can only request their own leave")
        typ=data.get("leave_type","annual")
        if typ not in LEAVE_TYPES: raise ValueError("Invalid leave type")
        days=float(data.get("days") or self.leave_days(data["start_date"],data["end_date"]))
        if days<=0: raise ValueError("Leave must include at least one working day")
        emp=self.get_employee(employee_id)
        if typ=="annual" and days>emp["annual_leave_balance"]: raise ValueError("Insufficient annual leave balance")
        if typ=="sick" and days>emp["sick_leave_balance"]: raise ValueError("Insufficient sick leave balance")
        overlap=one(self.db.execute("""SELECT id FROM leave_requests WHERE employee_id=? AND status IN ('pending','approved')
            AND start_date<=? AND end_date>=?""",(employee_id,data["end_date"],data["start_date"])))
        if overlap: raise ValueError("Leave overlaps an existing request")
        cur=self.db.execute("INSERT INTO leave_requests(employee_id,leave_type,start_date,end_date,days,reason,status,approver_id,created_at) VALUES(?,?,?,?,?,?,'pending',?,?)",
                            (employee_id,typ,data["start_date"],data["end_date"],days,data.get("reason",""),emp.get("manager_id"),now()))
        if emp.get("manager_id"): self.notify(emp["manager_id"],"New leave request","طلب إجازة جديد",f"{emp['name_en']} requested {days:g} days.",f"طلب {emp['name_ar']} إجازة {days:g} أيام.","leave")
        self.db.commit(); return one(self.db.execute("SELECT * FROM leave_requests WHERE id=?",(cur.lastrowid,)))
    def list_leave(self,user,status=None,employee_id=None):
        q="""SELECT l.*, e.name_en, e.name_ar, e.code, d.name_en department_en, d.name_ar department_ar
             FROM leave_requests l JOIN employees e ON e.id=l.employee_id LEFT JOIN departments d ON d.id=e.department_id WHERE 1=1"""
        args=[]
        if user["role"]=="employee": q+=" AND l.employee_id=?"; args.append(user["employee_id"])
        elif user["role"]=="manager" and not employee_id: q+=" AND (e.manager_id=? OR l.employee_id=?)"; args += [user["employee_id"],user["employee_id"]]
        elif employee_id: q+=" AND l.employee_id=?"; args.append(int(employee_id))
        if status: q+=" AND l.status=?"; args.append(status)
        return rows(self.db.execute(q+" ORDER BY l.created_at DESC",args))
    def decide_leave(self,user,leave_id,decision,note=""):
        self.require(user,"manager","hr_admin")
        if decision not in ("approved","rejected"): raise ValueError("Decision must be approved or rejected")
        req=one(self.db.execute("SELECT * FROM leave_requests WHERE id=?",(leave_id,)))
        if not req: raise ValueError("Leave request not found")
        if req["status"]!="pending": raise ValueError("Leave request already decided")
        emp=self.get_employee(req["employee_id"])
        if user["role"]=="manager" and emp.get("manager_id")!=user["employee_id"]: raise PermissionError("Only the direct manager or HR can decide")
        self.db.execute("UPDATE leave_requests SET status=?,approver_id=?,decision_note=?,decided_at=? WHERE id=?",
                        (decision,user["employee_id"],note,now(),leave_id))
        if decision=="approved":
            col={"annual":"annual_leave_balance","sick":"sick_leave_balance"}.get(req["leave_type"])
            if col: self.db.execute(f"UPDATE employees SET {col}=MAX(0,{col}-?) WHERE id=?",(req["days"],req["employee_id"]))
        self.notify(req["employee_id"],f"Leave {decision}","قرار الإجازة",f"Your {req['leave_type']} leave was {decision}.",f"تم اتخاذ قرار بشأن إجازتك: {decision}.","leave")
        self.db.commit(); return one(self.db.execute("SELECT * FROM leave_requests WHERE id=?",(leave_id,)))
    def cancel_leave(self,user,leave_id):
        req=one(self.db.execute("SELECT * FROM leave_requests WHERE id=?",(leave_id,)))
        if not req: raise ValueError("Leave request not found")
        if user["role"]=="employee" and req["employee_id"]!=user["employee_id"]: raise PermissionError("Not your leave request")
        if req["status"] not in ("pending","approved"): raise ValueError("Leave cannot be cancelled")
        if req["status"]=="approved":
            col={"annual":"annual_leave_balance","sick":"sick_leave_balance"}.get(req["leave_type"])
            if col: self.db.execute(f"UPDATE employees SET {col}={col}+? WHERE id=?",(req["days"],req["employee_id"]))
        self.db.execute("UPDATE leave_requests SET status='cancelled' WHERE id=?",(leave_id,)); self.db.commit()
        return one(self.db.execute("SELECT * FROM leave_requests WHERE id=?",(leave_id,)))

    # Payroll
    def payroll_preview(self,employee_id,period=None):
        emp=self.get_employee(employee_id)
        if not emp: raise ValueError("Employee not found")
        period=period or date.today().strftime("%Y-%m")
        agg=one(self.db.execute("""SELECT COALESCE(SUM(overtime_minutes),0) overtime, COALESCE(SUM(late_minutes),0) late
            FROM attendance WHERE employee_id=? AND substr(work_date,1,7)=?""",(employee_id,period)))
        unpaid=one(self.db.execute("""SELECT COALESCE(SUM(days),0) days FROM leave_requests WHERE employee_id=? AND leave_type='unpaid'
            AND status='approved' AND substr(start_date,1,7)=?""",(employee_id,period)))
        result=calculate_payroll(emp["basic_salary"],emp.get("housing"),emp.get("transport"),emp.get("other_allowances",0),
                                 agg["overtime"],agg["late"],unpaid["days"])
        return {"employee_id":employee_id,"period":period,"overtime_minutes":agg["overtime"],"late_minutes":agg["late"],
                "unpaid_leave_days":unpaid["days"],"note":"Simplified illustrative GOSI like estimate, not an official filing calculation.",
                **result.to_dict()}
    def run_payroll(self,user,period=None):
        self.require(user,"hr_admin")
        period=period or date.today().strftime("%Y-%m")
        items=[]
        for emp in self.list_employees(user,status="active"):
            p=self.payroll_preview(emp["id"],period)
            self.db.execute("""INSERT INTO payroll_items(employee_id,period,basic,housing,transport,other_allowances,overtime_pay,gross,late_deduction,unpaid_leave_deduction,gosi_like_employee,gosi_like_employer,total_deductions,net,status)
                VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,'final') ON CONFLICT(employee_id,period) DO UPDATE SET basic=excluded.basic,housing=excluded.housing,transport=excluded.transport,other_allowances=excluded.other_allowances,overtime_pay=excluded.overtime_pay,gross=excluded.gross,late_deduction=excluded.late_deduction,unpaid_leave_deduction=excluded.unpaid_leave_deduction,gosi_like_employee=excluded.gosi_like_employee,gosi_like_employer=excluded.gosi_like_employer,total_deductions=excluded.total_deductions,net=excluded.net,status='final'""",
                (emp["id"],period,p["basic"],p["housing"],p["transport"],p["other_allowances"],p["overtime_pay"],p["gross"],p["late_deduction"],p["unpaid_leave_deduction"],p["gosi_like_employee"],p["gosi_like_employer"],p["total_deductions"],p["net"]))
            items.append(p)
        self.db.commit()
        return {"period":period,"count":len(items),"total_gross":round(sum(i["gross"] for i in items),2),
                "total_net":round(sum(i["net"] for i in items),2),"items":items}
    def list_payroll(self,user,period=None,employee_id=None):
        q="""SELECT p.*, e.name_en, e.name_ar, e.code, d.name_en department_en, d.name_ar department_ar
             FROM payroll_items p JOIN employees e ON e.id=p.employee_id LEFT JOIN departments d ON d.id=e.department_id WHERE 1=1"""
        args=[]
        if user["role"]=="employee": q+=" AND p.employee_id=?"; args.append(user["employee_id"])
        elif user["role"]=="manager": q+=" AND (e.manager_id=? OR p.employee_id=?)"; args += [user["employee_id"],user["employee_id"]]
        elif employee_id: q+=" AND p.employee_id=?"; args.append(int(employee_id))
        if period: q+=" AND p.period=?"; args.append(period)
        return rows(self.db.execute(q+" ORDER BY p.period DESC, e.name_en",args))

    # Performance
    def list_goals(self,user,employee_id=None):
        q="SELECT g.*, e.name_en, e.name_ar FROM goals g JOIN employees e ON e.id=g.employee_id WHERE 1=1"; args=[]
        if user["role"]=="employee": q+=" AND g.employee_id=?"; args.append(user["employee_id"])
        elif employee_id: q+=" AND g.employee_id=?"; args.append(int(employee_id))
        return rows(self.db.execute(q+" ORDER BY g.target_date",args))
    def create_goal(self,user,data):
        employee_id=int(data.get("employee_id") or user["employee_id"])
        if not self.can_view_employee(user,employee_id): raise PermissionError("Insufficient permission")
        cur=self.db.execute("INSERT INTO goals(employee_id,title_en,title_ar,description,target_date,progress,status,weight) VALUES(?,?,?,?,?,?,?,?)",
            (employee_id,data["title_en"],data.get("title_ar",""),data.get("description",""),data.get("target_date"),int(data.get("progress",0)),data.get("status","in_progress"),int(data.get("weight",20))))
        self.db.commit(); return one(self.db.execute("SELECT * FROM goals WHERE id=?",(cur.lastrowid,)))
    def update_goal_progress(self,user,goal_id,progress):
        goal=one(self.db.execute("SELECT * FROM goals WHERE id=?",(goal_id,)))
        if not goal: raise ValueError("Goal not found")
        if not self.can_view_employee(user,goal["employee_id"]): raise PermissionError("Insufficient permission")
        progress=max(0,min(100,int(progress)))
        status="completed" if progress>=100 else "in_progress"
        self.db.execute("UPDATE goals SET progress=?,status=? WHERE id=?",(progress,status,goal_id)); self.db.commit()
        return one(self.db.execute("SELECT * FROM goals WHERE id=?",(goal_id,)))
    def list_reviews(self,user,employee_id=None):
        q="""SELECT r.*, e.name_en, e.name_ar, rv.name_en reviewer_en FROM reviews r JOIN employees e ON e.id=r.employee_id
             LEFT JOIN employees rv ON rv.id=r.reviewer_id WHERE 1=1"""; args=[]
        if user["role"]=="employee": q+=" AND r.employee_id=?"; args.append(user["employee_id"])
        elif employee_id: q+=" AND r.employee_id=?"; args.append(int(employee_id))
        return rows(self.db.execute(q+" ORDER BY r.created_at DESC",args))
    def create_review(self,user,data):
        self.require(user,"manager","hr_admin")
        rating=float(data["rating"])
        if not 0<=rating<=5: raise ValueError("Rating must be between 0 and 5")
        cur=self.db.execute("INSERT INTO reviews(employee_id,reviewer_id,period,rating,strengths,growth_areas,summary,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)",
            (data["employee_id"],user["employee_id"],data.get("period","2026 Q3"),rating,data.get("strengths",""),data.get("growth_areas",""),data.get("summary",""),data.get("status","draft"),now()))
        self.notify(int(data["employee_id"]),"Performance review added","تمت إضافة تقييم أداء","A new review is available.","يتوفر تقييم جديد.","performance")
        self.db.commit(); return one(self.db.execute("SELECT * FROM reviews WHERE id=?",(cur.lastrowid,)))

    # Announcements, documents, notifications
    def list_announcements(self): return rows(self.db.execute("SELECT * FROM announcements ORDER BY pinned DESC, created_at DESC"))
    def create_announcement(self,user,data):
        self.require(user,"manager","hr_admin")
        cur=self.db.execute("INSERT INTO announcements(title_en,title_ar,body_en,body_ar,audience,pinned,author_id,created_at) VALUES(?,?,?,?,?,?,?,?)",
            (data["title_en"],data.get("title_ar",""),data.get("body_en",""),data.get("body_ar",""),data.get("audience","all"),1 if data.get("pinned") else 0,user["employee_id"],now()))
        self.db.commit(); return one(self.db.execute("SELECT * FROM announcements WHERE id=?",(cur.lastrowid,)))
    def list_documents(self,user,employee_id=None):
        q="SELECT doc.*, e.name_en, e.name_ar FROM documents doc JOIN employees e ON e.id=doc.employee_id WHERE 1=1"; args=[]
        if user["role"]=="employee": q+=" AND doc.employee_id=?"; args.append(user["employee_id"])
        elif employee_id: q+=" AND doc.employee_id=?"; args.append(int(employee_id))
        return rows(self.db.execute(q+" ORDER BY doc.uploaded_at DESC",args))
    def create_document(self,user,data):
        employee_id=int(data.get("employee_id") or user["employee_id"])
        if not self.can_view_employee(user,employee_id): raise PermissionError("Insufficient permission")
        cur=self.db.execute("INSERT INTO documents(employee_id,title,doc_type,file_name,size_kb,expiry_date,status,uploaded_at) VALUES(?,?,?,?,?,?,?,?)",
            (employee_id,data["title"],data.get("doc_type","other"),data.get("file_name","document.pdf"),int(data.get("size_kb",0)),data.get("expiry_date"),data.get("status","valid"),now()))
        self.db.commit(); return one(self.db.execute("SELECT * FROM documents WHERE id=?",(cur.lastrowid,)))
    def notify(self,employee_id,title_en,title_ar,body_en,body_ar,kind="system"):
        u=one(self.db.execute("SELECT id FROM users WHERE employee_id=?",(employee_id,)))
        self.db.execute("INSERT INTO notifications(user_id,employee_id,title_en,title_ar,body_en,body_ar,kind,created_at) VALUES(?,?,?,?,?,?,?,?)",
                        (u["id"] if u else None,employee_id,title_en,title_ar,body_en,body_ar,kind,now()))
    def list_notifications(self,user):
        return rows(self.db.execute("SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 100",(user["id"],)))
    def mark_notification_read(self,user,notification_id):
        self.db.execute("UPDATE notifications SET is_read=1 WHERE id=? AND user_id=?",(notification_id,user["id"])); self.db.commit(); return {"ok":True}

    # Analytics
    def analytics(self):
        total=self.db.execute("SELECT COUNT(*) c FROM employees WHERE status='active'").fetchone()["c"]
        by_dept=self.list_departments()
        att=one(self.db.execute("""SELECT COUNT(*) total, SUM(CASE WHEN status IN ('present','late') THEN 1 ELSE 0 END) present,
            SUM(CASE WHEN status='late' THEN 1 ELSE 0 END) late, SUM(CASE WHEN status='absent' THEN 1 ELSE 0 END) absent,
            COALESCE(SUM(overtime_minutes),0) overtime, COALESCE(SUM(late_minutes),0) late_minutes FROM attendance"""))
        leave_by_type=rows(self.db.execute("SELECT leave_type, COUNT(*) count, COALESCE(SUM(days),0) days FROM leave_requests GROUP BY leave_type"))
        leave_by_status=rows(self.db.execute("SELECT status, COUNT(*) count FROM leave_requests GROUP BY status"))
        daily=rows(self.db.execute("""SELECT work_date, COUNT(*) total, SUM(CASE WHEN status IN ('present','late') THEN 1 ELSE 0 END) present,
            SUM(CASE WHEN status='late' THEN 1 ELSE 0 END) late FROM attendance GROUP BY work_date ORDER BY work_date"""))
        for d in daily: d["rate"]=round(100*d["present"]/d["total"],1) if d["total"] else 0
        payroll=one(self.db.execute("SELECT COALESCE(SUM(gross),0) gross, COALESCE(SUM(net),0) net, COUNT(*) count FROM payroll_items"))
        if not payroll["count"]:
            previews=[self.payroll_preview(e["id"]) for e in self.list_employees(status="active")]
            payroll={"gross":round(sum(p["gross"] for p in previews),2),"net":round(sum(p["net"] for p in previews),2),"count":len(previews),"estimated":True}
        pending=self.db.execute("SELECT COUNT(*) c FROM leave_requests WHERE status='pending'").fetchone()["c"]
        goals=one(self.db.execute("SELECT COUNT(*) total, COALESCE(AVG(progress),0) avg_progress, SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) completed FROM goals"))
        return {"headcount":total,"departments":by_dept,"attendance":{**att,"rate":round(100*(att["present"] or 0)/att["total"],1) if att["total"] else 0},
                "leave_by_type":leave_by_type,"leave_by_status":leave_by_status,"daily_attendance":daily,
                "payroll":payroll,"pending_leave":pending,"goals":goals,
                "avg_rating":round(self.db.execute("SELECT COALESCE(AVG(rating),0) r FROM reviews").fetchone()["r"],2)}
    def dashboard(self,user):
        a=self.analytics()
        return {"analytics":a,"announcements":self.list_announcements()[:4],
                "pending_leave":self.list_leave(user,status="pending")[:6],
                "notifications":self.list_notifications(user)[:6],
                "my_goals":self.list_goals(user,user["employee_id"])[:5]}
