"""REST API and static server. Developer: Abdalmahmoud Adil Alnoor Suliman."""
import json, os, mimetypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs
from .db import connect, init_db, seed_demo
from .service import HRService

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATIC = os.path.join(ROOT, "live-demo")

def make_handler(service):
    class Handler(BaseHTTPRequestHandler):
        server_version = "PremiumHR/1.0"
        def log_message(self, *args): pass
        def send_json(self, payload, status=200):
            body=json.dumps(payload,ensure_ascii=False).encode()
            self.send_response(status); self.send_header("Content-Type","application/json; charset=utf-8")
            self.send_header("Content-Length",str(len(body))); self.end_headers(); self.wfile.write(body)
        def body(self):
            length=int(self.headers.get("Content-Length") or 0)
            if not length: return {}
            return json.loads(self.rfile.read(length).decode() or "{}")
        def user(self):
            auth=self.headers.get("Authorization","")
            return service.authenticate(auth[7:] if auth.startswith("Bearer ") else "")
        def do_GET(self): self.route("GET")
        def do_POST(self): self.route("POST")
        def do_PATCH(self): self.route("PATCH")
        def do_DELETE(self): self.route("DELETE")
        def route(self, method):
            parsed=urlparse(self.path); path=parsed.path.rstrip("/") or "/"
            q={k:v[0] for k,v in parse_qs(parsed.query).items()}
            try:
                if path=="/api/health": return self.send_json({"ok":True,"service":"HR and Attendance Management System","developer":"Abdalmahmoud Adil Alnoor Suliman","demoData":True})
                if path=="/api/login" and method=="POST":
                    d=self.body(); return self.send_json(service.login(d.get("email"),d.get("password")))
                if path.startswith("/api/"):
                    user=self.user(); d=self.body() if method in ("POST","PATCH") else {}
                    routes={
                      ("GET","/api/me"): lambda: service.public_user(user),
                      ("POST","/api/logout"): lambda: service.logout(self.headers.get("Authorization","")[7:]),
                      ("GET","/api/dashboard"): lambda: service.dashboard(user),
                      ("GET","/api/analytics"): lambda: service.analytics(),
                      ("GET","/api/departments"): lambda: service.list_departments(),
                      ("POST","/api/departments"): lambda: service.create_department(user,d),
                      ("GET","/api/shifts"): lambda: service.list_shifts(),
                      ("POST","/api/shifts"): lambda: service.create_shift(user,d),
                      ("GET","/api/employees"): lambda: service.list_employees(user,q.get("search",""),q.get("department"),q.get("status")),
                      ("POST","/api/employees"): lambda: service.create_employee(user,d),
                      ("GET","/api/org-chart"): lambda: service.org_chart(),
                      ("GET","/api/schedules"): lambda: service.list_schedules(),
                      ("POST","/api/schedules"): lambda: service.assign_schedule(user,d),
                      ("GET","/api/attendance"): lambda: service.list_attendance(user,q.get("employee"),q.get("from"),q.get("to"),q.get("status")),
                      ("POST","/api/attendance/check-in"): lambda: service.check_in(user,d.get("employee_id"),d.get("at"),d.get("source","web")),
                      ("POST","/api/attendance/check-out"): lambda: service.check_out(user,d.get("employee_id"),d.get("at")),
                      ("GET","/api/leave"): lambda: service.list_leave(user,q.get("status"),q.get("employee")),
                      ("POST","/api/leave"): lambda: service.create_leave(user,d),
                      ("GET","/api/payroll"): lambda: service.list_payroll(user,q.get("period"),q.get("employee")),
                      ("POST","/api/payroll/run"): lambda: service.run_payroll(user,d.get("period")),
                      ("GET","/api/goals"): lambda: service.list_goals(user,q.get("employee")),
                      ("POST","/api/goals"): lambda: service.create_goal(user,d),
                      ("GET","/api/reviews"): lambda: service.list_reviews(user,q.get("employee")),
                      ("POST","/api/reviews"): lambda: service.create_review(user,d),
                      ("GET","/api/announcements"): lambda: service.list_announcements(),
                      ("POST","/api/announcements"): lambda: service.create_announcement(user,d),
                      ("GET","/api/documents"): lambda: service.list_documents(user,q.get("employee")),
                      ("POST","/api/documents"): lambda: service.create_document(user,d),
                      ("GET","/api/notifications"): lambda: service.list_notifications(user),
                    }
                    fn=routes.get((method,path))
                    if fn: return self.send_json(fn())
                    parts=[p for p in path.split("/") if p]
                    if len(parts)==3 and parts[1]=="employees" and method=="GET":
                        emp=service.get_employee(int(parts[2]))
                        if not emp: return self.send_json({"error":"Employee not found"},404)
                        return self.send_json(emp)
                    if len(parts)==3 and parts[1]=="employees" and method=="PATCH":
                        return self.send_json(service.update_employee(user,int(parts[2]),d))
                    if len(parts)==4 and parts[1]=="leave" and parts[3]=="decide" and method=="POST":
                        return self.send_json(service.decide_leave(user,int(parts[2]),d.get("decision"),d.get("note","")))
                    if len(parts)==4 and parts[1]=="leave" and parts[3]=="cancel" and method=="POST":
                        return self.send_json(service.cancel_leave(user,int(parts[2])))
                    if len(parts)==4 and parts[1]=="goals" and parts[3]=="progress" and method=="PATCH":
                        return self.send_json(service.update_goal_progress(user,int(parts[2]),d.get("progress",0)))
                    if len(parts)==4 and parts[1]=="notifications" and parts[3]=="read" and method=="POST":
                        return self.send_json(service.mark_notification_read(user,int(parts[2])))
                    if len(parts)==4 and parts[1]=="payroll" and parts[2]=="preview" and method=="GET":
                        return self.send_json(service.payroll_preview(int(parts[3]),q.get("period")))
                    return self.send_json({"error":"Route not found"},404)
                return self.static(path)
            except PermissionError as e: return self.send_json({"error":str(e)},403)
            except (ValueError,KeyError) as e: return self.send_json({"error":str(e)},400)
            except Exception as e: return self.send_json({"error":f"Server error: {e}"},500)
        def static(self,path):
            rel="index.html" if path=="/" else path.lstrip("/")
            full=os.path.normpath(os.path.join(STATIC,rel))
            if not full.startswith(STATIC) or not os.path.isfile(full):
                full=os.path.join(STATIC,"index.html")
            data=open(full,"rb").read()
            self.send_response(200); self.send_header("Content-Type",mimetypes.guess_type(full)[0] or "text/html")
            self.send_header("Content-Length",str(len(data))); self.end_headers(); self.wfile.write(data)
    return Handler

def serve(host="127.0.0.1",port=8090,db_path="data/hr.db"):
    conn=connect(db_path); init_db(conn); seed_demo(conn)
    server=ThreadingHTTPServer((host,port),make_handler(HRService(conn)))
    print(f"HR and Attendance Management System by Abdalmahmoud Adil Alnoor Suliman")
    print(f"Open http://{host}:{port}  Demo HR hr@demo.local / HrDemo123!")
    try: server.serve_forever()
    except KeyboardInterrupt: print("Stopped")
