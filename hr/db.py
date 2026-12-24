"""SQLite schema and honest fictional demo seed.
Developer: Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان
All seeded people, salaries and records are fictional demo data.
"""
import sqlite3, os
from datetime import date, timedelta, datetime, time
from .auth import hash_password

SCHEMA = """
CREATE TABLE IF NOT EXISTS departments(id INTEGER PRIMARY KEY, name_en TEXT, name_ar TEXT, code TEXT UNIQUE, location TEXT, budget REAL DEFAULT 0);
CREATE TABLE IF NOT EXISTS shifts(id INTEGER PRIMARY KEY, name_en TEXT, name_ar TEXT, start_time TEXT, end_time TEXT, grace_minutes INTEGER DEFAULT 10, break_minutes INTEGER DEFAULT 60, work_days TEXT DEFAULT 'Sun,Mon,Tue,Wed,Thu');
CREATE TABLE IF NOT EXISTS employees(id INTEGER PRIMARY KEY, code TEXT UNIQUE, name_en TEXT, name_ar TEXT, email TEXT UNIQUE, phone TEXT, job_title_en TEXT, job_title_ar TEXT, department_id INTEGER REFERENCES departments(id), manager_id INTEGER REFERENCES employees(id), shift_id INTEGER REFERENCES shifts(id), hire_date TEXT, status TEXT DEFAULT 'active', basic_salary REAL DEFAULT 0, housing REAL, transport REAL, other_allowances REAL DEFAULT 0, annual_leave_balance REAL DEFAULT 21, sick_leave_balance REAL DEFAULT 15, location TEXT DEFAULT 'Riyadh', is_demo INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, employee_id INTEGER REFERENCES employees(id), email TEXT UNIQUE, password_hash TEXT, role TEXT CHECK(role IN ('employee','manager','hr_admin')), active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id INTEGER, expires_at TEXT);
CREATE TABLE IF NOT EXISTS schedules(id INTEGER PRIMARY KEY, employee_id INTEGER, shift_id INTEGER, start_date TEXT, end_date TEXT, note TEXT);
CREATE TABLE IF NOT EXISTS attendance(id INTEGER PRIMARY KEY, employee_id INTEGER, work_date TEXT, check_in TEXT, check_out TEXT, status TEXT DEFAULT 'present', late_minutes INTEGER DEFAULT 0, early_leave_minutes INTEGER DEFAULT 0, overtime_minutes INTEGER DEFAULT 0, worked_minutes INTEGER DEFAULT 0, source TEXT DEFAULT 'web', note TEXT, UNIQUE(employee_id, work_date));
CREATE TABLE IF NOT EXISTS leave_requests(id INTEGER PRIMARY KEY, employee_id INTEGER, leave_type TEXT, start_date TEXT, end_date TEXT, days REAL, reason TEXT, status TEXT DEFAULT 'pending', approver_id INTEGER, decision_note TEXT, created_at TEXT, decided_at TEXT);
CREATE TABLE IF NOT EXISTS payroll_items(id INTEGER PRIMARY KEY, employee_id INTEGER, period TEXT, basic REAL, housing REAL, transport REAL, other_allowances REAL, overtime_pay REAL, gross REAL, late_deduction REAL, unpaid_leave_deduction REAL, gosi_like_employee REAL, gosi_like_employer REAL, total_deductions REAL, net REAL, status TEXT DEFAULT 'draft', UNIQUE(employee_id, period));
CREATE TABLE IF NOT EXISTS reviews(id INTEGER PRIMARY KEY, employee_id INTEGER, reviewer_id INTEGER, period TEXT, rating REAL, strengths TEXT, growth_areas TEXT, summary TEXT, status TEXT DEFAULT 'draft', created_at TEXT);
CREATE TABLE IF NOT EXISTS goals(id INTEGER PRIMARY KEY, employee_id INTEGER, title_en TEXT, title_ar TEXT, description TEXT, target_date TEXT, progress INTEGER DEFAULT 0, status TEXT DEFAULT 'in_progress', weight INTEGER DEFAULT 20);
CREATE TABLE IF NOT EXISTS announcements(id INTEGER PRIMARY KEY, title_en TEXT, title_ar TEXT, body_en TEXT, body_ar TEXT, audience TEXT DEFAULT 'all', pinned INTEGER DEFAULT 0, author_id INTEGER, created_at TEXT);
CREATE TABLE IF NOT EXISTS documents(id INTEGER PRIMARY KEY, employee_id INTEGER, title TEXT, doc_type TEXT, file_name TEXT, size_kb INTEGER, expiry_date TEXT, status TEXT DEFAULT 'valid', uploaded_at TEXT);
CREATE TABLE IF NOT EXISTS notifications(id INTEGER PRIMARY KEY, user_id INTEGER, employee_id INTEGER, title_en TEXT, title_ar TEXT, body_en TEXT, body_ar TEXT, kind TEXT, is_read INTEGER DEFAULT 0, created_at TEXT);
"""

def connect(path="data/hr.db"):
    if path != ":memory:":
        os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    conn = sqlite3.connect(path, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys=ON")
    return conn

def init_db(conn):
    conn.executescript(SCHEMA); conn.commit()

DEPARTMENTS = [
 ("People and Culture","الأفراد والثقافة","HR","Riyadh HQ",850000),
 ("Engineering","الهندسة","ENG","Riyadh HQ",2400000),
 ("Data and Analytics","البيانات والتحليلات","DATA","Riyadh HQ",1600000),
 ("Sales","المبيعات","SALES","Riyadh Branch",1800000),
 ("Operations","العمليات","OPS","Jeddah Branch",1400000),
 ("Finance","المالية","FIN","Riyadh HQ",1100000),
]
SHIFTS = [
 ("Morning Shift","الوردية الصباحية","08:00","17:00",10,60),
 ("Flexible Core","الدوام المرن","09:00","18:00",15,60),
 ("Evening Shift","الوردية المسائية","14:00","22:00",10,45),
]
# Fictional demo employees only. No real personal data.
EMPLOYEES = [
 # code, en, ar, title en, ar, dept, manager index(1-based or None), shift, salary, role
 ("EMP-001","Layla Demo Haddad","ليلى حداد التجريبية","HR Director","مديرة الموارد البشرية",1,None,2,22000,"hr_admin"),
 ("EMP-002","Omar Demo Khalil","عمر خليل التجريبي","Engineering Manager","مدير الهندسة",2,None,2,24000,"manager"),
 ("EMP-003","Sara Demo Nasser","سارة ناصر التجريبية","Data Analyst","محللة بيانات",3,6,2,13000,"employee"),
 ("EMP-004","Yusuf Demo Amin","يوسف أمين التجريبي","Senior Software Engineer","مهندس برمجيات أول",2,2,2,18000,"employee"),
 ("EMP-005","Nora Demo Saleh","نورا صالح التجريبية","HR Specialist","أخصائية موارد بشرية",1,1,1,11000,"employee"),
 ("EMP-006","Karim Demo Farouk","كريم فاروق التجريبي","Data Science Lead","قائد علم البيانات",3,None,2,21000,"manager"),
 ("EMP-007","Hana Demo Aziz","هنا عزيز التجريبية","BI Developer","مطورة ذكاء أعمال",3,6,2,14500,"employee"),
 ("EMP-008","Tariq Demo Mansour","طارق منصور التجريبي","Sales Manager","مدير المبيعات",4,None,1,19000,"manager"),
 ("EMP-009","Maha Demo Rashid","مها راشد التجريبية","Account Executive","تنفيذية حسابات",4,8,1,12000,"employee"),
 ("EMP-010","Bilal Demo Sharif","بلال شريف التجريبي","Operations Supervisor","مشرف العمليات",5,None,3,13500,"manager"),
 ("EMP-011","Rana Demo Habib","رنا حبيب التجريبية","Operations Coordinator","منسقة عمليات",5,10,3,9500,"employee"),
 ("EMP-012","Fadi Demo Nader","فادي نادر التجريبي","Finance Manager","مدير المالية",6,None,1,20000,"manager"),
 ("EMP-013","Dina Demo Kamal","دينا كمال التجريبية","Payroll Accountant","محاسبة رواتب",6,12,1,11500,"employee"),
 ("EMP-014","Samir Demo Jalal","سمير جلال التجريبي","Frontend Engineer","مهندس واجهات",2,2,2,15000,"employee"),
 ("EMP-015","Aya Demo Waleed","آية وليد التجريبية","Recruitment Specialist","أخصائية استقطاب",1,1,1,10500,"employee"),
 ("EMP-016","Ziad Demo Hamdan","زياد حمدان التجريبي","Data Engineer","مهندس بيانات",3,6,2,16500,"employee"),
 ("EMP-017","Lina Demo Qasim","لينا قاسم التجريبية","Customer Success Lead","قائدة نجاح العملاء",4,8,1,14000,"employee"),
 ("EMP-018","Adam Demo Rami","آدم رامي التجريبي","IT Support Specialist","أخصائي دعم تقني",2,2,1,10000,"employee"),
]
DEMO_PASSWORDS = {"hr_admin":"HrDemo123!","manager":"ManagerDemo123!","employee":"EmployeeDemo123!"}
# Primary demo logins (documented): hr@demo.local, manager@demo.local, employee@demo.local
PRIMARY = {1:"hr@demo.local",2:"manager@demo.local",3:"employee@demo.local"}

def seed_demo(conn):
    init_db(conn)
    if conn.execute("SELECT COUNT(*) c FROM employees").fetchone()["c"]:
        return False
    conn.executemany("INSERT INTO departments(name_en,name_ar,code,location,budget) VALUES(?,?,?,?,?)", DEPARTMENTS)
    conn.executemany("INSERT INTO shifts(name_en,name_ar,start_time,end_time,grace_minutes,break_minutes) VALUES(?,?,?,?,?,?)", SHIFTS)
    today = date.today()
    demo_hashes = {role: hash_password(pw) for role, pw in DEMO_PASSWORDS.items()}
    for i,e in enumerate(EMPLOYEES,1):
        code,en,ar,ten,tar,dept,mgr,shift,salary,role = e
        email = PRIMARY.get(i, f"demo{i}@demo.local")
        hire = (today - timedelta(days=180+i*37)).isoformat()
        conn.execute("""INSERT INTO employees(code,name_en,name_ar,email,phone,job_title_en,job_title_ar,department_id,manager_id,shift_id,hire_date,basic_salary,other_allowances,annual_leave_balance,location)
            VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
            (code,en,ar,email,f"+966500000{i:03d}",ten,tar,dept,None,shift,hire,salary,500 if i%3==0 else 0,21-(i%7),"Riyadh" if dept!=5 else "Jeddah"))
        conn.execute("INSERT INTO users(employee_id,email,password_hash,role) VALUES(?,?,?,?)",
                     (i,email,demo_hashes[role],role))
        conn.execute("INSERT INTO schedules(employee_id,shift_id,start_date,note) VALUES(?,?,?,?)",
                     (i,shift,(today-timedelta(days=30)).isoformat(),"Demo schedule"))
    for i,e in enumerate(EMPLOYEES,1):
        if e[6]: conn.execute("UPDATE employees SET manager_id=? WHERE id=?",(e[6],i))
    # Attendance: last 14 calendar days, deterministic fictional pattern
    for offset in range(14,0,-1):
        d = today - timedelta(days=offset)
        if d.weekday() in (4,5):  # Fri, Sat weekend in demo calendar
            continue
        for i,e in enumerate(EMPLOYEES,1):
            shift = SHIFTS[e[7]-1]
            sh,sm = map(int,shift[2].split(":")); eh,em = map(int,shift[3].split(":"))
            late = ((i*7+offset*3) % 26) if (i+offset)%5==0 else 0
            overtime = 45 if (i+offset)%6==0 else (30 if (i+offset)%9==0 else 0)
            absent = (i+offset)%23==0
            if absent:
                conn.execute("INSERT INTO attendance(employee_id,work_date,status,source,note) VALUES(?,?,'absent','demo','Demo record')",(i,d.isoformat()))
                continue
            cin = datetime.combine(d,time(sh,sm))+timedelta(minutes=late)
            cout = datetime.combine(d,time(eh,em))+timedelta(minutes=overtime)
            worked = int((cout-cin).total_seconds()//60)-shift[5]
            conn.execute("""INSERT INTO attendance(employee_id,work_date,check_in,check_out,status,late_minutes,overtime_minutes,worked_minutes,source,note)
                VALUES(?,?,?,?,?,?,?,?, 'demo','Demo record')""",
                (i,d.isoformat(),cin.isoformat(timespec="minutes"),cout.isoformat(timespec="minutes"),
                 "late" if late>shift[4] else "present",max(0,late-shift[4]),overtime,worked))
    leaves = [
      (3,"annual",(today+timedelta(days=10)).isoformat(),(today+timedelta(days=14)).isoformat(),5,"Family trip (demo)","pending",6),
      (7,"sick",(today-timedelta(days=3)).isoformat(),(today-timedelta(days=2)).isoformat(),2,"Medical note (demo)","approved",6),
      (9,"annual",(today+timedelta(days=5)).isoformat(),(today+timedelta(days=7)).isoformat(),3,"Personal (demo)","pending",8),
      (14,"remote",(today+timedelta(days=2)).isoformat(),(today+timedelta(days=2)).isoformat(),1,"Focus day (demo)","approved",2),
      (11,"unpaid",(today-timedelta(days=20)).isoformat(),(today-timedelta(days=19)).isoformat(),2,"Personal (demo)","approved",10),
      (16,"annual",(today+timedelta(days=18)).isoformat(),(today+timedelta(days=22)).isoformat(),5,"Travel (demo)","pending",6),
    ]
    for emp,typ,s,e,days,reason,status,approver in leaves:
        conn.execute("INSERT INTO leave_requests(employee_id,leave_type,start_date,end_date,days,reason,status,approver_id,created_at) VALUES(?,?,?,?,?,?,?,?,?)",
                     (emp,typ,s,e,days,reason,status,approver,datetime.now().isoformat(timespec="minutes")))
    goals = [
      (3,"Automate weekly KPI report","أتمتة تقرير المؤشرات الأسبوعي","Reduce manual reporting time by half",(today+timedelta(days=45)).isoformat(),72,"in_progress",30),
      (3,"Attendance data quality audit","تدقيق جودة بيانات الحضور","Clean duplicate and missing punches",(today+timedelta(days=25)).isoformat(),45,"in_progress",25),
      (7,"Executive BI dashboard","لوحة ذكاء أعمال تنفيذية","Launch department scorecards",(today+timedelta(days=60)).isoformat(),60,"in_progress",35),
      (4,"Platform reliability","موثوقية المنصة","Reach 99.9 percent uptime",(today+timedelta(days=90)).isoformat(),80,"in_progress",40),
      (9,"Grow key accounts","نمو الحسابات الرئيسية","Expand five strategic accounts",(today+timedelta(days=75)).isoformat(),55,"in_progress",35),
    ]
    conn.executemany("INSERT INTO goals(employee_id,title_en,title_ar,description,target_date,progress,status,weight) VALUES(?,?,?,?,?,?,?,?)",goals)
    reviews = [
      (3,6,"2026 Q2",4.6,"Strong analysis and clear storytelling","Deepen forecasting skills","Excellent quarter (demo)","completed"),
      (7,6,"2026 Q2",4.3,"Beautiful dashboards, fast delivery","Document data definitions","Very strong (demo)","completed"),
      (4,2,"2026 Q2",4.8,"Reliable architecture decisions","Mentor junior engineers","Outstanding (demo)","completed"),
      (9,8,"2026 Q2",4.1,"Trusted client relationships","Forecast accuracy","Strong (demo)","draft"),
    ]
    for r in reviews:
        conn.execute("INSERT INTO reviews(employee_id,reviewer_id,period,rating,strengths,growth_areas,summary,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)",
                     (*r,datetime.now().isoformat(timespec="minutes")))
    anns = [
      ("Welcome to the premium HR demo","مرحبا بكم في تجربة الموارد البشرية","All people, salaries and records here are fictional demo data.","جميع الأشخاص والرواتب والسجلات هنا بيانات تجريبية وهمية.","all",1,1),
      ("New flexible core hours","ساعات مرنة جديدة","Core collaboration hours now start at 10:00.","تبدأ ساعات التعاون الأساسية الآن عند 10:00.","all",1,1),
      ("Payroll cutoff reminder","تذكير بموعد إغلاق الرواتب","Please approve attendance before the 25th.","يرجى اعتماد الحضور قبل يوم 25.","managers",0,1),
    ]
    for a in anns:
        conn.execute("INSERT INTO announcements(title_en,title_ar,body_en,body_ar,audience,pinned,author_id,created_at) VALUES(?,?,?,?,?,?,?,?)",
                     (*a,datetime.now().isoformat(timespec="minutes")))
    docs = [(3,"Employment contract (demo)","contract","contract-demo.pdf",248,(today+timedelta(days=300)).isoformat()),
            (3,"National ID copy (demo metadata)","identity","identity-demo.pdf",180,(today+timedelta(days=500)).isoformat()),
            (7,"Degree certificate (demo)","education","degree-demo.pdf",420,None),
            (4,"Confidentiality agreement (demo)","policy","nda-demo.pdf",96,(today+timedelta(days=200)).isoformat())]
    for emp,title,typ,fn,size,exp in docs:
        conn.execute("INSERT INTO documents(employee_id,title,doc_type,file_name,size_kb,expiry_date,uploaded_at) VALUES(?,?,?,?,?,?,?)",
                     (emp,title,typ,fn,size,exp,datetime.now().isoformat(timespec="minutes")))
    for uid in (1,2,3):
        conn.execute("INSERT INTO notifications(user_id,employee_id,title_en,title_ar,body_en,body_ar,kind,created_at) VALUES(?,?,?,?,?,?,?,?)",
                     (uid,uid,"Demo workspace ready","مساحة التجربة جاهزة","Explore attendance, leave, payroll and analytics.","استكشف الحضور والإجازات والرواتب والتحليلات.","system",datetime.now().isoformat(timespec="minutes")))
    conn.commit()
    return True
