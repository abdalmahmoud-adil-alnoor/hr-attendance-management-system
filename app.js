"use strict";
/* HR and Attendance Management System. Developer: Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان
   Premium static demo. All people, salaries and records are fictional demo data. No external services. */
const CREDIT_EN="Abdalmahmoud Adil Alnoor Suliman", CREDIT_AR="عبدالمحمود عادل النور سليمان";
const STORE_KEY="hrPremiumDemoV1";
const I18N={
en:{app:"HR and Attendance",appSub:"People operations platform",tagline:"Attendance, leave, payroll, performance and people analytics in one premium bilingual workspace.",demoData:"Fictional demo data",noReal:"No real personal data is used anywhere in this demo.",welcome:"Welcome back",chooseDemo:"Choose a one click demo account, or sign in with the demo credentials.",employee:"Employee",manager:"Manager",hr:"HR Admin",employeeDesc:"My attendance, leave, payslip and goals",managerDesc:"Team approvals, reviews and schedules",hrDesc:"Full people, payroll and analytics control",orSignIn:"or sign in",email:"Email",password:"Password",signIn:"Sign in",developedBy:"Developed by",features:"features",employeesWord:"demo employees",departmentsWord:"departments",rolesWord:"roles",langsWord:"languages",
dashboard:"Dashboard",employees:"Employees",departments:"Departments",shifts:"Shifts and Schedules",attendance:"Attendance",leave:"Leave",payroll:"Payroll",performance:"Performance",announcements:"Announcements",documents:"Documents",org:"Org Chart",analytics:"Analytics",notifications:"Notifications",guide:"Guide and Demo",logout:"Log out",search:"Search people, departments, records",resetDemo:"Reset demo data",exportData:"Export demo JSON",
headcount:"Headcount",attendanceRate:"Attendance rate",pendingLeave:"Pending leave",payrollNet:"Estimated net payroll",avgRating:"Average rating",overtime:"Overtime minutes",present:"Present",late:"Late",absent:"Absent",today:"Today",liveClock:"Live attendance clock",checkIn:"Check in",checkOut:"Check out",checkedIn:"Checked in at",checkedOut:"Checked out at",notChecked:"Not checked in yet",shift:"Shift",grace:"grace minutes",
headcountByDept:"Headcount by department",attendanceTrend:"Attendance trend",leaveMix:"Leave mix",latestAnnouncements:"Latest announcements",approvals:"Leave approvals waiting",myGoals:"My goals",quickActions:"Quick actions",requestLeave:"Request leave",addEmployee:"Add employee",addAnnouncement:"Add announcement",runPayroll:"Run payroll",viewAnalytics:"View analytics",
directory:"Employee directory",allDepartments:"All departments",allStatuses:"All statuses",active:"Active",onLeave:"On leave",inactive:"Inactive",name:"Name",job:"Job title",department:"Department",managerCol:"Manager",location:"Location",salary:"Basic salary",status:"Status",actions:"Actions",view:"View",save:"Save",cancel:"Cancel",close:"Close",add:"Add",code:"Code",phone:"Phone",hireDate:"Hire date",role:"Role",
budget:"Budget",salaryTotal:"Monthly basic total",people:"people",addDepartment:"Add department",deptNameEn:"Department name in English",deptNameAr:"Department name in Arabic",budgetSar:"Budget in SAR",
shiftCards:"Shift patterns",weeklySchedule:"Weekly schedule",assignShift:"Assign shift",start:"Start",end:"End",breakMins:"Break minutes",workDays:"Working days",sun:"Sun",mon:"Mon",tue:"Tue",wed:"Wed",thu:"Thu",
attendanceRecords:"Attendance records",all:"All",date:"Date",worked:"Worked",lateMins:"Late minutes",overtimeMins:"Overtime minutes",earlyLeave:"Early leave",source:"Source",from:"From",to:"To",
leaveBalance:"Leave balances",annual:"Annual",sick:"Sick",remote:"Remote",unpaid:"Unpaid",emergency:"Emergency",maternity:"Maternity",paternity:"Paternity",days:"days",remaining:"remaining",leaveRequests:"Leave requests",approve:"Approve",reject:"Reject",pending:"Pending",approved:"Approved",rejected:"Rejected",cancelled:"Cancelled",reason:"Reason",type:"Type",submitRequest:"Submit request",
payrollTitle:"Payroll summary",period:"Period",gross:"Gross",deductions:"Deductions",net:"Net pay",payslip:"Payslip",basic:"Basic salary",housing:"Housing allowance",transport:"Transport allowance",otherAllow:"Other allowances",overtimePay:"Overtime pay",lateDeduction:"Late deduction",unpaidDeduction:"Unpaid leave deduction",gosi:"GOSI like employee estimate",gosiEmployer:"GOSI like employer estimate",gosiNote:"Simplified illustrative GOSI like estimate only. It is not an official filing calculation.",totalGross:"Total gross",totalNet:"Total net",payrollByDept:"Net payroll by department",sar:"SAR",
goals:"Goals",reviews:"Performance reviews",addGoal:"Add goal",addReview:"Add review",progress:"Progress",targetDate:"Target date",rating:"Rating",strengths:"Strengths",growth:"Growth areas",summary:"Summary",completed:"Completed",inProgress:"In progress",
pinned:"Pinned",audience:"Audience",titleEn:"Title in English",titleAr:"Title in Arabic",bodyEn:"Message in English",bodyAr:"Message in Arabic",
docTitle:"Document title",docType:"Document type",fileName:"File name",size:"Size",expiry:"Expiry date",valid:"Valid",expiring:"Expiring soon",expired:"Expired",addDocument:"Add document metadata",metadataOnly:"Metadata only. Files are not uploaded in this demo.",
orgTitle:"Organisation chart",analyticsTitle:"HR analytics",insights:"Insights",lateVsOvertime:"Late versus overtime minutes",leaveByType:"Leave days by type",goalCompletion:"Goal completion",markRead:"Mark read",markAllRead:"Mark all read",unread:"unread",noData:"Nothing here yet",tryFilter:"Try a different search or filter.",
guideTitle:"Guide, demo accounts and honest notes",demoAccounts:"Demo accounts",howItWorks:"How this demo works",guideBody:"This static premium demo stores fictional data in your browser local storage. The full project also includes a Python and SQLite backend with hashed passwords, role based access and a REST API. Use Reset demo data to restore the original fictional seed at any time.",backendNote:"Backend roles are employee, manager and HR Admin. Attendance calculates late time after the shift grace period, overtime after shift end, worked minutes after break, and payroll from salary, allowances, overtime, late time, unpaid leave and the simplified GOSI like estimate.",
toastCheckedIn:"Checked in successfully",toastCheckedOut:"Checked out successfully",toastSaved:"Saved successfully",toastLeave:"Leave request submitted",toastDecision:"Leave decision saved",toastPayroll:"Payroll run completed",toastReset:"Demo data restored",toastInvalid:"Invalid demo email or password",toastAlready:"Already recorded for today",
detail:"Employee detail",annualBalance:"Annual leave balance",sickBalance:"Sick leave balance",directReports:"Direct reports",searchPlaceholder:"Search by name, code, job or email",filterStatus:"Filter by status",filterType:"Filter by type",thisMonth:"This month",insightRate:"Attendance is healthy when the rate stays above 92 percent.",insightPending:"Clear pending leave quickly so teams can plan cover.",insightPayroll:"Review overtime and late minutes before finalising payroll.",insightGoals:"Goals above 70 percent are on a strong path to completion."},
ar:{app:"الموارد البشرية والحضور",appSub:"منصة عمليات الأفراد",tagline:"الحضور والإجازات والرواتب والأداء وتحليلات الأفراد في مساحة واحدة فاخرة ثنائية اللغة.",demoData:"بيانات تجريبية وهمية",noReal:"لا تستخدم أي بيانات شخصية حقيقية في هذه التجربة.",welcome:"مرحبا بعودتك",chooseDemo:"اختر حسابا تجريبيا بنقرة واحدة أو سجل الدخول ببيانات التجربة.",employee:"موظف",manager:"مدير",hr:"مسؤول الموارد البشرية",employeeDesc:"حضوري وإجازاتي وقسيمة راتبي وأهدافي",managerDesc:"اعتمادات الفريق والتقييمات والجداول",hrDesc:"تحكم كامل في الأفراد والرواتب والتحليلات",orSignIn:"أو سجل الدخول",email:"البريد الإلكتروني",password:"كلمة المرور",signIn:"تسجيل الدخول",developedBy:"تطوير",features:"ميزة",employeesWord:"موظفا تجريبيا",departmentsWord:"إدارات",rolesWord:"أدوار",langsWord:"لغتان",
dashboard:"لوحة القيادة",employees:"الموظفون",departments:"الإدارات",shifts:"الورديات والجداول",attendance:"الحضور",leave:"الإجازات",payroll:"الرواتب",performance:"الأداء",announcements:"الإعلانات",documents:"المستندات",org:"الهيكل التنظيمي",analytics:"التحليلات",notifications:"الإشعارات",guide:"الدليل والتجربة",logout:"تسجيل الخروج",search:"ابحث عن الأشخاص والإدارات والسجلات",resetDemo:"إعادة بيانات التجربة",exportData:"تصدير بيانات التجربة",
headcount:"عدد الموظفين",attendanceRate:"نسبة الحضور",pendingLeave:"إجازات معلقة",payrollNet:"صافي الرواتب التقديري",avgRating:"متوسط التقييم",overtime:"دقائق العمل الإضافي",present:"حاضر",late:"متأخر",absent:"غائب",today:"اليوم",liveClock:"ساعة الحضور المباشرة",checkIn:"تسجيل الحضور",checkOut:"تسجيل الانصراف",checkedIn:"تم الحضور عند",checkedOut:"تم الانصراف عند",notChecked:"لم يتم تسجيل الحضور بعد",shift:"الوردية",grace:"دقائق سماح",
headcountByDept:"عدد الموظفين حسب الإدارة",attendanceTrend:"اتجاه الحضور",leaveMix:"توزيع الإجازات",latestAnnouncements:"أحدث الإعلانات",approvals:"طلبات إجازة بانتظار الاعتماد",myGoals:"أهدافي",quickActions:"إجراءات سريعة",requestLeave:"طلب إجازة",addEmployee:"إضافة موظف",addAnnouncement:"إضافة إعلان",runPayroll:"تشغيل الرواتب",viewAnalytics:"عرض التحليلات",
directory:"دليل الموظفين",allDepartments:"كل الإدارات",allStatuses:"كل الحالات",active:"نشط",onLeave:"في إجازة",inactive:"غير نشط",name:"الاسم",job:"المسمى الوظيفي",department:"الإدارة",managerCol:"المدير",location:"الموقع",salary:"الراتب الأساسي",status:"الحالة",actions:"الإجراءات",view:"عرض",save:"حفظ",cancel:"إلغاء",close:"إغلاق",add:"إضافة",code:"الرمز",phone:"الهاتف",hireDate:"تاريخ التعيين",role:"الدور",
budget:"الميزانية",salaryTotal:"إجمالي الأساسي الشهري",people:"شخص",addDepartment:"إضافة إدارة",deptNameEn:"اسم الإدارة بالإنجليزية",deptNameAr:"اسم الإدارة بالعربية",budgetSar:"الميزانية بالريال",
shiftCards:"أنماط الورديات",weeklySchedule:"الجدول الأسبوعي",assignShift:"تعيين وردية",start:"البداية",end:"النهاية",breakMins:"دقائق الاستراحة",workDays:"أيام العمل",sun:"الأحد",mon:"الاثنين",tue:"الثلاثاء",wed:"الأربعاء",thu:"الخميس",
attendanceRecords:"سجلات الحضور",all:"الكل",date:"التاريخ",worked:"ساعات العمل",lateMins:"دقائق التأخير",overtimeMins:"دقائق إضافية",earlyLeave:"انصراف مبكر",source:"المصدر",from:"من",to:"إلى",
leaveBalance:"أرصدة الإجازات",annual:"سنوية",sick:"مرضية",remote:"عمل عن بعد",unpaid:"بدون راتب",emergency:"طارئة",maternity:"أمومة",paternity:"أبوة",days:"أيام",remaining:"متبقي",leaveRequests:"طلبات الإجازة",approve:"اعتماد",reject:"رفض",pending:"معلق",approved:"معتمد",rejected:"مرفوض",cancelled:"ملغي",reason:"السبب",type:"النوع",submitRequest:"إرسال الطلب",
payrollTitle:"ملخص الرواتب",period:"الفترة",gross:"الإجمالي",deductions:"الاستقطاعات",net:"صافي الراتب",payslip:"قسيمة الراتب",basic:"الراتب الأساسي",housing:"بدل السكن",transport:"بدل النقل",otherAllow:"بدلات أخرى",overtimePay:"أجر العمل الإضافي",lateDeduction:"استقطاع التأخير",unpaidDeduction:"استقطاع إجازة بدون راتب",gosi:"تقدير التأمينات للموظف",gosiEmployer:"تقدير التأمينات لصاحب العمل",gosiNote:"تقدير مبسط توضيحي شبيه بالتأمينات الاجتماعية فقط وليس حسابا رسميا للإيداع.",totalGross:"إجمالي الرواتب",totalNet:"إجمالي الصافي",payrollByDept:"صافي الرواتب حسب الإدارة",sar:"ريال",
goals:"الأهداف",reviews:"تقييمات الأداء",addGoal:"إضافة هدف",addReview:"إضافة تقييم",progress:"التقدم",targetDate:"التاريخ المستهدف",rating:"التقييم",strengths:"نقاط القوة",growth:"مجالات التطوير",summary:"الملخص",completed:"مكتمل",inProgress:"قيد التنفيذ",
pinned:"مثبت",audience:"الجمهور",titleEn:"العنوان بالإنجليزية",titleAr:"العنوان بالعربية",bodyEn:"الرسالة بالإنجليزية",bodyAr:"الرسالة بالعربية",
docTitle:"عنوان المستند",docType:"نوع المستند",fileName:"اسم الملف",size:"الحجم",expiry:"تاريخ الانتهاء",valid:"ساري",expiring:"ينتهي قريبا",expired:"منتهي",addDocument:"إضافة بيانات مستند",metadataOnly:"بيانات وصفية فقط ولا ترفع ملفات في هذه التجربة.",
orgTitle:"الهيكل التنظيمي",analyticsTitle:"تحليلات الموارد البشرية",insights:"رؤى",lateVsOvertime:"دقائق التأخير مقابل الإضافي",leaveByType:"أيام الإجازة حسب النوع",goalCompletion:"إنجاز الأهداف",markRead:"تعليم كمقروء",markAllRead:"تعليم الكل كمقروء",unread:"غير مقروء",noData:"لا يوجد شيء هنا بعد",tryFilter:"جرب بحثا أو مرشحا مختلفا.",
guideTitle:"الدليل والحسابات التجريبية وملاحظات صادقة",demoAccounts:"الحسابات التجريبية",howItWorks:"كيف تعمل هذه التجربة",guideBody:"تخزن هذه التجربة الفاخرة بيانات وهمية في التخزين المحلي للمتصفح. يتضمن المشروع الكامل أيضا خادما بلغة بايثون وقاعدة بيانات مع كلمات مرور مشفرة وصلاحيات حسب الدور وواجهة برمجية. استخدم إعادة بيانات التجربة لاستعادة البيانات الوهمية الأصلية في أي وقت.",backendNote:"أدوار الخادم هي موظف ومدير ومسؤول موارد بشرية. يحسب الحضور التأخير بعد فترة السماح والعمل الإضافي بعد نهاية الوردية ودقائق العمل بعد الاستراحة والرواتب من الراتب والبدلات والإضافي والتأخير والإجازة بدون راتب وتقدير التأمينات المبسط.",
toastCheckedIn:"تم تسجيل الحضور بنجاح",toastCheckedOut:"تم تسجيل الانصراف بنجاح",toastSaved:"تم الحفظ بنجاح",toastLeave:"تم إرسال طلب الإجازة",toastDecision:"تم حفظ قرار الإجازة",toastPayroll:"اكتمل تشغيل الرواتب",toastReset:"تمت استعادة بيانات التجربة",toastInvalid:"بريد أو كلمة مرور تجريبية غير صحيحة",toastAlready:"مسجل مسبقا لهذا اليوم",
detail:"تفاصيل الموظف",annualBalance:"رصيد الإجازة السنوية",sickBalance:"رصيد الإجازة المرضية",directReports:"المرؤوسون المباشرون",searchPlaceholder:"ابحث بالاسم أو الرمز أو الوظيفة أو البريد",filterStatus:"تصفية حسب الحالة",filterType:"تصفية حسب النوع",thisMonth:"هذا الشهر",insightRate:"يكون الحضور صحيا عندما تبقى النسبة فوق 92 بالمئة.",insightPending:"اعتمد الإجازات المعلقة بسرعة لتخطط الفرق للتغطية.",insightPayroll:"راجع دقائق الإضافي والتأخير قبل اعتماد الرواتب.",insightGoals:"الأهداف فوق 70 بالمئة في طريق قوي للإنجاز."}
};
const DEPARTMENTS=[[1,"People and Culture","الأفراد والثقافة","HR","Riyadh HQ",850000],[2,"Engineering","الهندسة","ENG","Riyadh HQ",2400000],[3,"Data and Analytics","البيانات والتحليلات","DATA","Riyadh HQ",1600000],[4,"Sales","المبيعات","SALES","Riyadh Branch",1800000],[5,"Operations","العمليات","OPS","Jeddah Branch",1400000],[6,"Finance","المالية","FIN","Riyadh HQ",1100000]];
const SHIFTS=[[1,"Morning Shift","الوردية الصباحية","08:00","17:00",10,60],[2,"Flexible Core","الدوام المرن","09:00","18:00",15,60],[3,"Evening Shift","الوردية المسائية","14:00","22:00",10,45]];
const PEOPLE=[
[1,"Layla Demo Haddad","ليلى حداد التجريبية","HR Director","مديرة الموارد البشرية",1,null,2,22000,"hr"],
[2,"Omar Demo Khalil","عمر خليل التجريبي","Engineering Manager","مدير الهندسة",2,null,2,24000,"manager"],
[3,"Sara Demo Nasser","سارة ناصر التجريبية","Data Analyst","محللة بيانات",3,6,2,13000,"employee"],
[4,"Yusuf Demo Amin","يوسف أمين التجريبي","Senior Software Engineer","مهندس برمجيات أول",2,2,2,18000,"employee"],
[5,"Nora Demo Saleh","نورا صالح التجريبية","HR Specialist","أخصائية موارد بشرية",1,1,1,11000,"employee"],
[6,"Karim Demo Farouk","كريم فاروق التجريبي","Data Science Lead","قائد علم البيانات",3,null,2,21000,"manager"],
[7,"Hana Demo Aziz","هنا عزيز التجريبية","BI Developer","مطورة ذكاء أعمال",3,6,2,14500,"employee"],
[8,"Tariq Demo Mansour","طارق منصور التجريبي","Sales Manager","مدير المبيعات",4,null,1,19000,"manager"],
[9,"Maha Demo Rashid","مها راشد التجريبية","Account Executive","تنفيذية حسابات",4,8,1,12000,"employee"],
[10,"Bilal Demo Sharif","بلال شريف التجريبي","Operations Supervisor","مشرف العمليات",5,null,3,13500,"manager"],
[11,"Rana Demo Habib","رنا حبيب التجريبية","Operations Coordinator","منسقة عمليات",5,10,3,9500,"employee"],
[12,"Fadi Demo Nader","فادي نادر التجريبي","Finance Manager","مدير المالية",6,null,1,20000,"manager"],
[13,"Dina Demo Kamal","دينا كمال التجريبية","Payroll Accountant","محاسبة رواتب",6,12,1,11500,"employee"],
[14,"Samir Demo Jalal","سمير جلال التجريبي","Frontend Engineer","مهندس واجهات",2,2,2,15000,"employee"],
[15,"Aya Demo Waleed","آية وليد التجريبية","Recruitment Specialist","أخصائية استقطاب",1,1,1,10500,"employee"],
[16,"Ziad Demo Hamdan","زياد حمدان التجريبي","Data Engineer","مهندس بيانات",3,6,2,16500,"employee"],
[17,"Lina Demo Qasim","لينا قاسم التجريبية","Customer Success Lead","قائدة نجاح العملاء",4,8,1,14000,"employee"],
[18,"Adam Demo Rami","آدم رامي التجريبي","IT Support Specialist","أخصائي دعم تقني",2,2,1,10000,"employee"]];
const DEMO_PASSWORDS={hr:"HrDemo123!",manager:"ManagerDemo123!",employee:"EmployeeDemo123!"};
function iso(d){return d.toISOString().slice(0,10)}
function addDays(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x}
function seed(){
 const today=new Date();today.setHours(0,0,0,0);
 const employees=PEOPLE.filter(p=>typeof p[0]==="number").map((p,i)=>({id:p[0],code:"EMP-"+String(p[0]).padStart(3,"0"),nameEn:p[1],nameAr:p[2],titleEn:p[3],titleAr:p[4],deptId:p[5],managerId:p[6],shiftId:p[7],salary:p[8],role:p[9],email:p[0]===1?"hr@demo.local":p[0]===2?"manager@demo.local":p[0]===3?"employee@demo.local":"demo"+p[0]+"@demo.local",phone:"+966500000"+String(p[0]).padStart(3,"0"),hireDate:iso(addDays(today,-(180+p[0]*37))),status:p[0]===11?"onLeave":"active",annualBalance:21-(p[0]%7),sickBalance:15,otherAllow:p[0]%3===0?500:0,location:p[5]===5?"Jeddah":"Riyadh"}));
 const attendance=[];
 for(let offset=14;offset>=1;offset--){const d=addDays(today,-offset);if([5,6].includes(d.getDay()))continue;
  employees.forEach(e=>{const sh=SHIFTS[e.shiftId-1];const lateRaw=(e.id+offset)%5===0?((e.id*7+offset*3)%26):0;const overtime=(e.id+offset)%6===0?45:((e.id+offset)%9===0?30:0);const absent=(e.id+offset)%23===0;
   const start=new Date(d);const [shh,shm]=sh[3].split(":").map(Number);const [ehh,ehm]=sh[4].split(":").map(Number);start.setHours(shh,shm+lateRaw,0,0);const end=new Date(d);end.setHours(ehh,ehm+overtime,0,0);
   attendance.push({id:attendance.length+1,employeeId:e.id,date:iso(d),checkIn:absent?null:start.toTimeString().slice(0,5),checkOut:absent?null:end.toTimeString().slice(0,5),status:absent?"absent":(lateRaw>sh[5]?"late":"present"),late:absent?0:Math.max(0,lateRaw-sh[5]),overtime:absent?0:overtime,early:0,worked:absent?0:Math.round((end-start)/60000)-sh[6],source:"Demo"})})}
 return {version:1,lang:"en",theme:"light",userId:null,view:"dashboard",
  departments:DEPARTMENTS.map(d=>({id:d[0],nameEn:d[1],nameAr:d[2],code:d[3],location:d[4],budget:d[5]})),
  shifts:SHIFTS.map(s=>({id:s[0],nameEn:s[1],nameAr:s[2],start:s[3],end:s[4],grace:s[5],breakMins:s[6]})),
  employees,attendance,
  leave:[
   {id:1,employeeId:3,type:"annual",start:iso(addDays(today,10)),end:iso(addDays(today,14)),days:5,reason:"Family trip (demo)",status:"pending"},
   {id:2,employeeId:7,type:"sick",start:iso(addDays(today,-3)),end:iso(addDays(today,-2)),days:2,reason:"Medical note (demo)",status:"approved"},
   {id:3,employeeId:9,type:"annual",start:iso(addDays(today,5)),end:iso(addDays(today,7)),days:3,reason:"Personal (demo)",status:"pending"},
   {id:4,employeeId:14,type:"remote",start:iso(addDays(today,2)),end:iso(addDays(today,2)),days:1,reason:"Focus day (demo)",status:"approved"},
   {id:5,employeeId:11,type:"unpaid",start:iso(addDays(today,-20)),end:iso(addDays(today,-19)),days:2,reason:"Personal (demo)",status:"approved"},
   {id:6,employeeId:16,type:"annual",start:iso(addDays(today,18)),end:iso(addDays(today,22)),days:5,reason:"Travel (demo)",status:"pending"}],
  goals:[
   {id:1,employeeId:3,titleEn:"Automate weekly KPI report",titleAr:"أتمتة تقرير المؤشرات الأسبوعي",target:iso(addDays(today,45)),progress:72,status:"inProgress"},
   {id:2,employeeId:3,titleEn:"Attendance data quality audit",titleAr:"تدقيق جودة بيانات الحضور",target:iso(addDays(today,25)),progress:45,status:"inProgress"},
   {id:3,employeeId:7,titleEn:"Executive BI dashboard",titleAr:"لوحة ذكاء أعمال تنفيذية",target:iso(addDays(today,60)),progress:60,status:"inProgress"},
   {id:4,employeeId:4,titleEn:"Platform reliability",titleAr:"موثوقية المنصة",target:iso(addDays(today,90)),progress:80,status:"inProgress"},
   {id:5,employeeId:9,titleEn:"Grow key accounts",titleAr:"نمو الحسابات الرئيسية",target:iso(addDays(today,75)),progress:55,status:"inProgress"}],
  reviews:[
   {id:1,employeeId:3,reviewerId:6,period:"2026 Q2",rating:4.6,strengths:"Strong analysis and clear storytelling",growth:"Deepen forecasting skills",summary:"Excellent quarter (demo)",status:"completed"},
   {id:2,employeeId:7,reviewerId:6,period:"2026 Q2",rating:4.3,strengths:"Beautiful dashboards, fast delivery",growth:"Document data definitions",summary:"Very strong (demo)",status:"completed"},
   {id:3,employeeId:4,reviewerId:2,period:"2026 Q2",rating:4.8,strengths:"Reliable architecture decisions",growth:"Mentor junior engineers",summary:"Outstanding (demo)",status:"completed"},
   {id:4,employeeId:9,reviewerId:8,period:"2026 Q2",rating:4.1,strengths:"Trusted client relationships",growth:"Forecast accuracy",summary:"Strong (demo)",status:"inProgress"}],
  announcements:[
   {id:1,titleEn:"Welcome to the premium HR demo",titleAr:"مرحبا بكم في تجربة الموارد البشرية",bodyEn:"All people, salaries and records here are fictional demo data.",bodyAr:"جميع الأشخاص والرواتب والسجلات هنا بيانات تجريبية وهمية.",audience:"all",pinned:true,date:iso(today)},
   {id:2,titleEn:"New flexible core hours",titleAr:"ساعات مرنة جديدة",bodyEn:"Core collaboration hours now start at 10:00.",bodyAr:"تبدأ ساعات التعاون الأساسية الآن عند 10:00.",audience:"all",pinned:true,date:iso(addDays(today,-2))},
   {id:3,titleEn:"Payroll cutoff reminder",titleAr:"تذكير بموعد إغلاق الرواتب",bodyEn:"Please approve attendance before the 25th.",bodyAr:"يرجى اعتماد الحضور قبل يوم 25.",audience:"managers",pinned:false,date:iso(addDays(today,-4))}],
  documents:[
   {id:1,employeeId:3,title:"Employment contract (demo)",type:"contract",fileName:"contract-demo.pdf",sizeKb:248,expiry:iso(addDays(today,300))},
   {id:2,employeeId:3,title:"National ID copy (demo metadata)",type:"identity",fileName:"identity-demo.pdf",sizeKb:180,expiry:iso(addDays(today,500))},
   {id:3,employeeId:7,title:"Degree certificate (demo)",type:"education",fileName:"degree-demo.pdf",sizeKb:420,expiry:""},
   {id:4,employeeId:4,title:"Confidentiality agreement (demo)",type:"policy",fileName:"nda-demo.pdf",sizeKb:96,expiry:iso(addDays(today,200))}],
  notifications:[
   {id:1,userId:1,titleEn:"Demo workspace ready",titleAr:"مساحة التجربة جاهزة",bodyEn:"Explore attendance, leave, payroll and analytics.",bodyAr:"استكشف الحضور والإجازات والرواتب والتحليلات.",read:false,date:iso(today)},
   {id:2,userId:2,titleEn:"Demo workspace ready",titleAr:"مساحة التجربة جاهزة",bodyEn:"Explore attendance, leave, payroll and analytics.",bodyAr:"استكشف الحضور والإجازات والرواتب والتحليلات.",read:false,date:iso(today)},
   {id:3,userId:3,titleEn:"Demo workspace ready",titleAr:"مساحة التجربة جاهزة",bodyEn:"Explore attendance, leave, payroll and analytics.",bodyAr:"استكشف الحضور والإجازات والرواتب والتحليلات.",read:false,date:iso(today)}],
  payrollRuns:[]};
}
let state;
try{state=JSON.parse(localStorage.getItem(STORE_KEY))||seed()}catch(e){state=seed()}
let ui={search:"",dept:"",status:"",leaveStatus:"",leaveType:"",attStatus:"",attSearch:"",docSearch:"",period:new Date().toISOString().slice(0,7),sidebar:false};
function save(){localStorage.setItem(STORE_KEY,JSON.stringify(state))}
function t(k){return (I18N[state.lang]&&I18N[state.lang][k])||I18N.en[k]||k}
function L(en,ar){return state.lang==="ar"?(ar||en):en}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function money(n){return Math.round(Number(n||0)).toLocaleString(state.lang==="ar"?"ar-SA":"en-US")+" "+t("sar")}
function num(n){return Number(n||0).toLocaleString(state.lang==="ar"?"ar-SA":"en-US")}
function emp(id){return state.employees.find(e=>e.id===Number(id))}
function dept(id){return state.departments.find(d=>d.id===Number(id))}
function shiftOf(e){return state.shifts.find(s=>s.id===e.shiftId)||state.shifts[0]}
function me(){return emp(state.userId)}
function initials(e){return L(e.nameEn,e.nameAr).split(" ").filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase()}
function avatar(e,cls=""){return `<span class="avatar ${cls}">${esc(initials(e))}</span>`}
function person(e){return `<span class="person">${avatar(e)}<span><b>${esc(L(e.nameEn,e.nameAr))}</b><span>${esc(e.code)} · ${esc(L(e.titleEn,e.titleAr))}</span></span></span>`}
function badge(status){const map={present:"",late:"amber",absent:"rose",pending:"amber",approved:"",rejected:"rose",cancelled:"grey",active:"",onLeave:"blue",inactive:"grey",completed:"",inProgress:"violet",valid:"",expiring:"amber",expired:"rose"};return `<span class="badge ${map[status]||"grey"}">${esc(t(status)||status)}</span>`}
function toast(msg){const el=document.createElement("div");el.className="toast";el.textContent=msg;document.getElementById("toastRoot").appendChild(el);setTimeout(()=>el.remove(),3400)}
function payrollFor(e,period){
 const rows=state.attendance.filter(a=>a.employeeId===e.id&&a.date.startsWith(period));
 const overtime=rows.reduce((s,a)=>s+(a.overtime||0),0),late=rows.reduce((s,a)=>s+(a.late||0),0);
 const unpaid=state.leave.filter(l=>l.employeeId===e.id&&l.type==="unpaid"&&l.status==="approved"&&l.start.startsWith(period)).reduce((s,l)=>s+l.days,0);
 const basic=e.salary,housing=Math.round(basic*.25),transport=Math.min(Math.round(basic*.10),1000),other=e.otherAllow||0;
 const hourly=basic/(22*8),overtimePay=hourly*1.5*overtime/60,lateDed=hourly*late/60,unpaidDed=(basic+housing+transport)/22*unpaid;
 const contributory=Math.min(basic+housing,45000),gosi=contributory*.0975,gosiEr=contributory*.1175;
 const gross=basic+housing+transport+other+overtimePay,deductions=lateDed+unpaidDed+gosi;
 return {employeeId:e.id,period,basic,housing,transport,other,overtime,overtimePay,late,lateDed,unpaid,unpaidDed,gosi,gosiEr,gross,deductions,net:gross-deductions};
}
function visibleEmployees(){const u=me();if(!u)return[];if(u.role==="employee")return state.employees;return state.employees}
function canApprove(l){const u=me();const e=emp(l.employeeId);return u&&(u.role==="hr"||(u.role==="manager"&&e&&e.managerId===u.id))}
function analytics(){
 const total=state.employees.filter(e=>e.status!=="inactive").length;
 const att=state.attendance,present=att.filter(a=>["present","late"].includes(a.status)).length;
 const byDept=state.departments.map(d=>({dept:d,count:state.employees.filter(e=>e.deptId===d.id).length,salary:state.employees.filter(e=>e.deptId===d.id).reduce((s,e)=>s+e.salary,0),net:state.employees.filter(e=>e.deptId===d.id).reduce((s,e)=>s+payrollFor(e,ui.period).net,0)}));
 const daily={};att.forEach(a=>{daily[a.date]=daily[a.date]||{date:a.date,total:0,present:0,late:0};daily[a.date].total++;if(["present","late"].includes(a.status))daily[a.date].present++;if(a.status==="late")daily[a.date].late++});
 const dailyArr=Object.values(daily).sort((a,b)=>a.date.localeCompare(b.date)).map(d=>({...d,rate:Math.round(1000*d.present/d.total)/10}));
 const leaveTypes=["annual","sick","remote","unpaid","emergency"].map(type=>({type,days:state.leave.filter(l=>l.type===type).reduce((s,l)=>s+l.days,0),count:state.leave.filter(l=>l.type===type).length})).filter(x=>x.days>0);
 const pays=state.employees.map(e=>payrollFor(e,ui.period));
 return {total,rate:att.length?Math.round(1000*present/att.length)/10:0,present,late:att.filter(a=>a.status==="late").length,absent:att.filter(a=>a.status==="absent").length,overtime:att.reduce((s,a)=>s+(a.overtime||0),0),lateMins:att.reduce((s,a)=>s+(a.late||0),0),byDept,daily:dailyArr,leaveTypes,pays,gross:pays.reduce((s,p)=>s+p.gross,0),net:pays.reduce((s,p)=>s+p.net,0),pending:state.leave.filter(l=>l.status==="pending").length,avgRating:state.reviews.length?state.reviews.reduce((s,r)=>s+r.rating,0)/state.reviews.length:0,goalAvg:state.goals.length?Math.round(state.goals.reduce((s,g)=>s+g.progress,0)/state.goals.length):0};
}
function barChart(items,color="linear-gradient(90deg,#0f766e,#2dd4bf)"){
 const max=Math.max(...items.map(i=>i.value),1);
 return `<div class="barChart">${items.map(i=>`<div class="barRow"><span>${esc(i.label)}</span><span class="barTrack"><span class="barFill" style="display:block;width:${Math.max(3,100*i.value/max)}%;background:${i.color||color}"></span></span><b>${esc(i.display??num(i.value))}</b></div>`).join("")}</div>`;
}
function donut(items){
 const colors=["#0f766e","#f59e0b","#2563eb","#e11d48","#7c3aed","#16a34a"];const total=items.reduce((s,i)=>s+i.value,0)||1;let offset=25;
 const circles=items.map((i,idx)=>{const pct=100*i.value/total;const c=`<circle r="15.915" cx="21" cy="21" fill="transparent" stroke="${colors[idx%colors.length]}" stroke-width="6" stroke-dasharray="${pct} ${100-pct}" stroke-dashoffset="${offset}"></circle>`;offset-=pct;return c}).join("");
 return `<div class="donutWrap"><svg width="170" height="170" viewBox="0 0 42 42" role="img"><circle r="15.915" cx="21" cy="21" fill="transparent" stroke="#e5efec" stroke-width="6"></circle>${circles}<text x="21" y="20" text-anchor="middle" font-size="7" font-weight="800" fill="currentColor">${num(total)}</text><text x="21" y="25" text-anchor="middle" font-size="3.2" fill="#61736f">${esc(t("days"))}</text></svg><div class="legend">${items.map((i,idx)=>`<span><i style="background:${colors[idx%colors.length]}"></i>${esc(i.label)} · <b>${num(i.value)}</b></span>`).join("")}</div></div>`;
}
function lineChart(points){
 if(!points.length)return `<div class="empty">${t("noData")}</div>`;
 const w=640,h=220,p=28,max=100,min=Math.min(70,...points.map(x=>x.rate));
 const coords=points.map((pt,i)=>[p+i*(w-2*p)/Math.max(1,points.length-1),h-p-((pt.rate-min)/(max-min))*(h-2*p)]);
 const path=coords.map((c,i)=>(i?"L":"M")+c[0].toFixed(1)+" "+c[1].toFixed(1)).join(" ");
 return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14b8a6" stop-opacity=".35"/><stop offset="1" stop-color="#14b8a6" stop-opacity="0"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="${p}" x2="${w-p}" y1="${p+i*(h-2*p)/3}" y2="${p+i*(h-2*p)/3}" stroke="#dce8e4"/><text x="2" y="${p+i*(h-2*p)/3+4}" font-size="11" fill="#61736f">${Math.round(max-i*(max-min)/3)}%</text>`).join("")}<path d="${path} L ${coords[coords.length-1][0]} ${h-p} L ${coords[0][0]} ${h-p} Z" fill="url(#ag)"/><path d="${path}" fill="none" stroke="#0f766e" stroke-width="3.5" stroke-linecap="round"/>${coords.map((c,i)=>`<circle cx="${c[0]}" cy="${c[1]}" r="4.5" fill="#f59e0b" stroke="#fff" stroke-width="2"><title>${points[i].date}: ${points[i].rate}%</title></circle>`).join("")}</svg><div class="muted" style="display:flex;justify-content:space-between;font-size:.8rem"><span>${points[0].date}</span><span>${points[points.length-1].date}</span></div>`;
}

const NAV=[["dashboard","▦"],["employees","👥"],["departments","🏢"],["shifts","🕘"],["attendance","✓"],["leave","🌴"],["payroll","💳"],["performance","★"],["announcements","📣"],["documents","🗂"],["org","🌳"],["analytics","📊"],["notifications","🔔"],["guide","?"]];
function roleLabel(role){return role==="hr"?t("hr"):t(role)}
function todayRecord(){const d=iso(new Date());return state.attendance.find(a=>a.employeeId===state.userId&&a.date===d)}
function clockWidget(){
 const u=me(),sh=shiftOf(u),rec=todayRecord();
 return `<section class="card clockCard"><div class="cardHead"><h3>${t("liveClock")}</h3><span class="spacer badge amber">${t("demoData")}</span></div>
 <div class="clock" id="liveClock">--:--:--</div><p class="muted">${new Date().toLocaleDateString(state.lang==="ar"?"ar-SA":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${esc(L(sh.nameEn,sh.nameAr))} ${sh.start} ${t("to")} ${sh.end} · ${sh.grace} ${t("grace")}</p>
 <p>${rec&&rec.checkIn?`${t("checkedIn")} <b>${rec.checkIn}</b>${rec.checkOut?` · ${t("checkedOut")} <b>${rec.checkOut}</b>`:""}`:t("notChecked")}</p>
 <div class="clockActions"><button class="btn gold" onclick="doCheckIn()" ${rec&&rec.checkIn?"disabled":""}>${t("checkIn")}</button>
 <button class="btn secondary" onclick="doCheckOut()" ${!rec||!rec.checkIn||rec.checkOut?"disabled":""}>${t("checkOut")}</button>
 <button class="btn secondary" onclick="go('leave')">${t("requestLeave")}</button></div></section>`;
}
function renderLogin(){
 document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";document.body.className=state.theme==="dark"?"dark":"";
 const accounts=[["hr",1,"gold"],["manager",2,"violet"],["employee",3,""]];
 document.getElementById("app").innerHTML=`<main class="login">
 <section class="hero"><div><div class="logo"><span class="logoMark">HR</span><span>${t("app")}<small style="display:block;color:#bfe9e1">${t("appSub")}</small></span></div>
 <h1>${t("tagline")}</h1><p>${t("demoData")} · ${t("noReal")}</p>
 <div class="heroStats"><div><b>18</b><span>${t("employeesWord")}</span></div><div><b>6</b><span>${t("departmentsWord")}</span></div><div><b>3</b><span>${t("rolesWord")}</span></div><div><b>30+</b><span>${t("features")}</span></div></div></div>
 <p class="credit">${t("developedBy")} <b>${state.lang==="ar"?CREDIT_AR:CREDIT_EN}</b><br>${state.lang==="ar"?CREDIT_EN:CREDIT_AR}</p></section>
 <section class="loginCard"><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn secondary small" onclick="toggleLang()">${state.lang==="ar"?"English":"العربية"}</button><button class="btn secondary small" onclick="toggleTheme()">${state.theme==="dark"?"☀":"🌙"}</button></div>
 <h2>${t("welcome")}</h2><p class="muted">${t("chooseDemo")}</p>
 <div class="demoGrid">${accounts.map(([role,id,cls])=>{const e=emp(id);return `<button class="demoAccount" onclick="demoLogin(${id})">${avatar(e,cls)}<span><b>${roleLabel(role)} · ${esc(L(e.nameEn,e.nameAr))}</b><span>${t(role+"Desc")}<br>${e.email} · ${DEMO_PASSWORDS[role]}</span></span><span class="go">→</span></button>`}).join("")}</div>
 <div class="divider">${t("orSignIn")}</div>
 <form onsubmit="manualLogin(event)" class="formGrid"><label class="full">${t("email")}<input class="input" id="loginEmail" type="email" required placeholder="hr@demo.local"></label>
 <label class="full">${t("password")}<input class="input" id="loginPassword" type="password" required placeholder="HrDemo123!"></label>
 <button class="btn full" style="grid-column:1/-1">${t("signIn")}</button></form>
 <p class="muted" style="font-size:.85rem">${t("demoData")}. ${t("developedBy")} ${state.lang==="ar"?CREDIT_AR:CREDIT_EN}.</p></section></main>`;
}
function shell(content){
 const u=me(),a=analytics(),unread=state.notifications.filter(n=>n.userId===u.id&&!n.read).length;
 document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";document.body.className=state.theme==="dark"?"dark":"";
 return `<div class="shell"><aside class="sidebar ${ui.sidebar?"open":""}">
 <div class="logo"><span class="logoMark">HR</span><span>${t("app")}<small>${t("appSub")}</small></span></div>
 <nav class="nav">${NAV.map(([v,ico])=>`<button class="${state.view===v?"active":""}" onclick="go('${v}')"><span class="ico">${ico}</span>${t(v)}${v==="leave"&&a.pending?`<span class="count">${a.pending}</span>`:""}${v==="notifications"&&unread?`<span class="count">${unread}</span>`:""}</button>`).join("")}</nav>
 <div class="sideFoot"><b>${t("demoData")}</b><br>${t("noReal")}<br><br>${t("developedBy")}<br><b style="color:#fff">${state.lang==="ar"?CREDIT_AR:CREDIT_EN}</b></div></aside>
 <main class="main"><header class="topbar"><button class="iconBtn menuBtn" onclick="ui.sidebar=!ui.sidebar;render()">☰</button>
 <div><h1>${t(state.view)}</h1><div class="sub">${esc(L(u.nameEn,u.nameAr))} · ${roleLabel(u.role)} · ${esc(L(dept(u.deptId).nameEn,dept(u.deptId).nameAr))}</div></div>
 <div class="search"><input class="input" placeholder="${t("search")}" value="${esc(ui.search)}" oninput="ui.search=this.value;if(state.view!=='employees')state.view='employees';renderMainOnly()" aria-label="${t("search")}"></div>
 <button class="btn secondary small" onclick="toggleLang()">${state.lang==="ar"?"English":"العربية"}</button>
 <button class="iconBtn" onclick="toggleTheme()" aria-label="Theme">${state.theme==="dark"?"☀":"🌙"}</button>
 <button class="iconBtn" onclick="go('notifications')" aria-label="${t("notifications")}">🔔${unread?'<span class="dot"></span>':""}</button>
 <span class="userChip">${avatar(u)}<span class="who"><b>${esc(L(u.nameEn,u.nameAr))}</b><span>${roleLabel(u.role)}</span></span></span>
 <button class="btn secondary small" onclick="logout()">${t("logout")}</button></header>
 <div id="viewRoot">${content}</div>
 <footer class="footerCredit">${t("app")} · ${t("demoData")}<br>${t("developedBy")} <b>${CREDIT_EN}</b> · <b>${CREDIT_AR}</b></footer></main></div>`;
}
function kpi(label,value,hint){return `<section class="card kpi"><div class="label">${label}</div><div class="value">${value}</div><div class="hint">${hint}</div></section>`}
function viewDashboard(){
 const a=analytics(),u=me();
 const pending=state.leave.filter(l=>l.status==="pending"&&(u.role==="hr"||canApprove(l)||l.employeeId===u.id));
 return `<div class="grid kpis">
 ${kpi(t("headcount"),num(a.total),t("demoData"))}${kpi(t("attendanceRate"),a.rate+"%",num(a.present)+" "+t("present"))}
 ${kpi(t("pendingLeave"),num(a.pending),t("approvals"))}${kpi(t("payrollNet"),money(a.net),t("thisMonth"))}
 ${kpi(t("avgRating"),a.avgRating.toFixed(1)+" / 5",t("reviews"))}${kpi(t("overtime"),num(a.overtime),t("late")+" "+num(a.lateMins))}
 </div><div class="grid cols2" style="margin-top:17px"><div class="grid">
 <section class="card"><div class="cardHead"><h3>${t("attendanceTrend")}</h3><span class="spacer badge">${a.rate}%</span></div>${lineChart(a.daily)}</section>
 <div class="grid cols2"><section class="card"><div class="cardHead"><h3>${t("headcountByDept")}</h3></div>${barChart(a.byDept.map(x=>({label:L(x.dept.nameEn,x.dept.nameAr),value:x.count})))}</section>
 <section class="card"><div class="cardHead"><h3>${t("leaveMix")}</h3></div>${donut(a.leaveTypes.map(x=>({label:t(x.type),value:x.days})))}</section></div></div>
 <div class="grid">${clockWidget()}
 <section class="card"><div class="cardHead"><h3>${t("quickActions")}</h3></div><div style="display:flex;flex-wrap:wrap;gap:9px">
 <button class="btn small" onclick="openLeaveForm()">${t("requestLeave")}</button>
 ${u.role==="hr"?`<button class="btn small gold" onclick="openEmployeeForm()">${t("addEmployee")}</button><button class="btn small secondary" onclick="runPayroll()">${t("runPayroll")}</button>`:""}
 <button class="btn small secondary" onclick="go('analytics')">${t("viewAnalytics")}</button></div></section>
 <section class="card"><div class="cardHead"><h3>${t("approvals")}</h3><span class="spacer badge amber">${pending.length}</span></div><div class="list">
 ${pending.slice(0,4).map(l=>leaveItem(l)).join("")||`<div class="empty">${t("noData")}</div>`}</div></section>
 <section class="card"><div class="cardHead"><h3>${t("latestAnnouncements")}</h3></div><div class="list">
 ${state.announcements.slice(0,3).map(x=>`<article class="listItem"><span>📣</span><span><b>${esc(L(x.titleEn,x.titleAr))}</b><p>${esc(L(x.bodyEn,x.bodyAr))}</p></span>${x.pinned?`<span class="badge amber">${t("pinned")}</span>`:""}</article>`).join("")}</div></section>
 </div></div>`;
}
function leaveItem(l){
 const e=emp(l.employeeId);
 return `<article class="listItem">${avatar(e)}<span><b>${esc(L(e.nameEn,e.nameAr))} · ${t(l.type)}</b><p>${l.start} ${t("to")} ${l.end} · ${l.days} ${t("days")} · ${esc(l.reason)}</p></span>
 <span class="spacer" style="display:grid;gap:7px;justify-items:end">${badge(l.status)}
 ${l.status==="pending"&&canApprove(l)?`<span style="display:flex;gap:6px"><button class="btn small" onclick="decideLeave(${l.id},'approved')">${t("approve")}</button><button class="btn small danger" onclick="decideLeave(${l.id},'rejected')">${t("reject")}</button></span>`:""}
 ${l.status==="pending"&&l.employeeId===state.userId?`<button class="btn small secondary" onclick="cancelLeave(${l.id})">${t("cancel")}</button>`:""}</span></article>`;
}
function viewEmployees(){
 const u=me();let list=state.employees.filter(e=>{
  const q=ui.search.trim().toLowerCase();
  return (!q||[e.nameEn,e.nameAr,e.code,e.email,e.titleEn,e.titleAr].join(" ").toLowerCase().includes(q))&&(!ui.dept||e.deptId===Number(ui.dept))&&(!ui.status||e.status===ui.status)});
 return `<section class="card"><div class="cardHead"><h3>${t("directory")}</h3><span class="badge">${list.length} ${t("people")}</span><span class="spacer"></span>
 ${u.role==="hr"?`<button class="btn small" onclick="openEmployeeForm()">${t("addEmployee")}</button>`:""}</div>
 <div class="toolbar"><label class="grow">${t("search")}<input class="input" value="${esc(ui.search)}" placeholder="${t("searchPlaceholder")}" oninput="ui.search=this.value;renderMainOnly()"></label>
 <label>${t("department")}<select class="input" onchange="ui.dept=this.value;render()"><option value="">${t("allDepartments")}</option>${state.departments.map(d=>`<option value="${d.id}" ${ui.dept==d.id?"selected":""}>${esc(L(d.nameEn,d.nameAr))}</option>`).join("")}</select></label>
 <label>${t("status")}<select class="input" onchange="ui.status=this.value;render()"><option value="">${t("allStatuses")}</option>${["active","onLeave","inactive"].map(s=>`<option value="${s}" ${ui.status===s?"selected":""}>${t(s)}</option>`).join("")}</select></label></div>
 ${list.length?`<div class="tableWrap"><table><thead><tr><th>${t("name")}</th><th>${t("department")}</th><th>${t("managerCol")}</th><th>${t("shift")}</th><th>${t("location")}</th><th>${t("salary")}</th><th>${t("status")}</th><th>${t("actions")}</th></tr></thead><tbody>
 ${list.map(e=>`<tr><td>${person(e)}</td><td>${esc(L(dept(e.deptId).nameEn,dept(e.deptId).nameAr))}</td><td>${e.managerId?esc(L(emp(e.managerId).nameEn,emp(e.managerId).nameAr)):"-"}</td><td>${esc(L(shiftOf(e).nameEn,shiftOf(e).nameAr))}<br><span class="muted">${shiftOf(e).start} ${t("to")} ${shiftOf(e).end}</span></td><td>${esc(e.location)}</td><td>${u.role!=="employee"||e.id===u.id?money(e.salary):"••••"}</td><td>${badge(e.status)}</td><td><button class="btn small secondary" onclick="openEmployeeDetail(${e.id})">${t("view")}</button></td></tr>`).join("")}
 </tbody></table></div>`:`<div class="empty"><div class="bigIco">👥</div>${t("noData")}<br>${t("tryFilter")}</div>`}</section>`;
}
function viewDepartments(){
 const a=analytics(),u=me();
 return `${u.role==="hr"?`<div style="margin-bottom:15px"><button class="btn" onclick="openDepartmentForm()">${t("addDepartment")}</button></div>`:""}
 <div class="grid cols3">${a.byDept.map(x=>`<section class="card deptCard"><span class="badge">${esc(x.dept.code)}</span><h3>${esc(L(x.dept.nameEn,x.dept.nameAr))}</h3>
 <div class="big">${num(x.count)}</div><p class="muted">${t("people")} · ${esc(x.dept.location)}</p>
 <p>${t("salaryTotal")}<br><b>${money(x.salary)}</b></p><p>${t("budget")}<br><b>${money(x.dept.budget)}</b></p>
 <div class="progress"><i style="width:${Math.min(100,100*x.salary*12/Math.max(1,x.dept.budget))}%"></i></div>
 <p class="muted">${state.employees.filter(e=>e.deptId===x.dept.id).slice(0,4).map(e=>esc(L(e.nameEn,e.nameAr))).join(" · ")}</p>
 <button class="btn small secondary" onclick="ui.dept='${x.dept.id}';go('employees')">${t("employees")}</button></section>`).join("")}</div>`;
}
function viewShifts(){
 const u=me();
 return `<div class="grid cols3">${state.shifts.map(s=>`<section class="card deptCard"><span class="badge blue">${s.start} ${t("to")} ${s.end}</span><h3>${esc(L(s.nameEn,s.nameAr))}</h3>
 <div class="big">${num(state.employees.filter(e=>e.shiftId===s.id).length)}</div><p class="muted">${t("people")} · ${s.grace} ${t("grace")} · ${s.breakMins} ${t("breakMins")}</p>
 <p>${t("workDays")}: ${t("sun")} ${t("to")} ${t("thu")}</p></section>`).join("")}</div>
 <section class="card" style="margin-top:17px"><div class="cardHead"><h3>${t("weeklySchedule")}</h3><span class="spacer"></span>${u.role!=="employee"?`<button class="btn small" onclick="openScheduleForm()">${t("assignShift")}</button>`:""}</div>
 <div class="tableWrap"><table><thead><tr><th>${t("name")}</th><th>${t("department")}</th>${["sun","mon","tue","wed","thu"].map(d=>`<th>${t(d)}</th>`).join("")}</tr></thead><tbody>
 ${state.employees.map(e=>{const s=shiftOf(e);return `<tr><td>${person(e)}</td><td>${esc(L(dept(e.deptId).nameEn,dept(e.deptId).nameAr))}</td>${[0,1,2,3,4].map(()=>`<td><span class="badge ${s.id===3?"violet":s.id===2?"blue":""}">${s.start} ${t("to")} ${s.end}</span></td>`).join("")}</tr>`}).join("")}
 </tbody></table></div></section>`;
}
function viewAttendance(){
 const u=me();let list=state.attendance.slice().sort((a,b)=>b.date.localeCompare(a.date));
 if(u.role==="employee")list=list.filter(a=>a.employeeId===u.id);
 if(u.role==="manager")list=list.filter(a=>a.employeeId===u.id||emp(a.employeeId).managerId===u.id);
 list=list.filter(a=>(!ui.attStatus||a.status===ui.attStatus)&&(!ui.attSearch||[emp(a.employeeId).nameEn,emp(a.employeeId).nameAr,emp(a.employeeId).code].join(" ").toLowerCase().includes(ui.attSearch.toLowerCase())));
 const present=list.filter(a=>["present","late"].includes(a.status)).length;
 return `<div class="grid cols2"><div>${clockWidget()}</div><section class="card"><div class="cardHead"><h3>${t("attendanceRate")}</h3></div>
 <div class="grid cols3">${kpi(t("present"),num(present),t("attendanceRecords"))}${kpi(t("late"),num(list.filter(a=>a.status==="late").length),t("lateMins")+" "+num(list.reduce((s,a)=>s+a.late,0)))}${kpi(t("overtime"),num(list.reduce((s,a)=>s+a.overtime,0)),t("overtimeMins"))}</div>
 <p class="muted">${t("insightRate")}</p></section></div>
 <section class="card" style="margin-top:17px"><div class="cardHead"><h3>${t("attendanceRecords")}</h3><span class="badge">${list.length}</span></div>
 <div class="toolbar"><label class="grow">${t("search")}<input class="input" value="${esc(ui.attSearch)}" oninput="ui.attSearch=this.value;renderMainOnly()"></label>
 <label>${t("status")}<select class="input" onchange="ui.attStatus=this.value;render()"><option value="">${t("all")}</option>${["present","late","absent"].map(s=>`<option value="${s}" ${ui.attStatus===s?"selected":""}>${t(s)}</option>`).join("")}</select></label></div>
 <div class="tableWrap"><table><thead><tr><th>${t("name")}</th><th>${t("date")}</th><th>${t("checkIn")}</th><th>${t("checkOut")}</th><th>${t("status")}</th><th>${t("lateMins")}</th><th>${t("overtimeMins")}</th><th>${t("worked")}</th><th>${t("source")}</th></tr></thead><tbody>
 ${list.slice(0,80).map(a=>`<tr><td>${person(emp(a.employeeId))}</td><td>${a.date}</td><td>${a.checkIn||"-"}</td><td>${a.checkOut||"-"}</td><td>${badge(a.status)}</td><td>${num(a.late)}</td><td>${num(a.overtime)}</td><td>${a.worked?Math.floor(a.worked/60)+"h "+(a.worked%60)+"m":"-"}</td><td>${esc(a.source)}</td></tr>`).join("")}
 </tbody></table></div></section>`;
}
function viewLeave(){
 const u=me();let list=state.leave.slice().sort((a,b)=>b.id-a.id);
 if(u.role==="employee")list=list.filter(l=>l.employeeId===u.id);
 if(u.role==="manager")list=list.filter(l=>l.employeeId===u.id||emp(l.employeeId).managerId===u.id);
 list=list.filter(l=>(!ui.leaveStatus||l.status===ui.leaveStatus)&&(!ui.leaveType||l.type===ui.leaveType));
 return `<div class="grid cols4">${kpi(t("annualBalance"),num(u.annualBalance)+" "+t("days"),t("remaining"))}${kpi(t("sickBalance"),num(u.sickBalance)+" "+t("days"),t("remaining"))}
 ${kpi(t("pendingLeave"),num(state.leave.filter(l=>l.status==="pending").length),t("approvals"))}${kpi(t("approved"),num(state.leave.filter(l=>l.status==="approved").length),t("leaveRequests"))}</div>
 <section class="card" style="margin-top:17px"><div class="cardHead"><h3>${t("leaveRequests")}</h3><span class="spacer"></span><button class="btn small" onclick="openLeaveForm()">${t("requestLeave")}</button></div>
 <div class="toolbar"><label>${t("filterStatus")}<select class="input" onchange="ui.leaveStatus=this.value;render()"><option value="">${t("all")}</option>${["pending","approved","rejected","cancelled"].map(s=>`<option value="${s}" ${ui.leaveStatus===s?"selected":""}>${t(s)}</option>`).join("")}</select></label>
 <label>${t("filterType")}<select class="input" onchange="ui.leaveType=this.value;render()"><option value="">${t("all")}</option>${["annual","sick","remote","unpaid","emergency"].map(s=>`<option value="${s}" ${ui.leaveType===s?"selected":""}>${t(s)}</option>`).join("")}</select></label></div>
 <div class="list">${list.map(leaveItem).join("")||`<div class="empty">${t("noData")}</div>`}</div></section>`;
}
function viewPayroll(){
 const u=me(),a=analytics();let emps=state.employees;
 if(u.role==="employee")emps=emps.filter(e=>e.id===u.id);
 if(u.role==="manager")emps=emps.filter(e=>e.id===u.id||e.managerId===u.id);
 const pays=emps.map(e=>({e,p:payrollFor(e,ui.period)}));
 return `<div class="grid kpis" style="grid-template-columns:repeat(4,1fr)">${kpi(t("totalGross"),money(pays.reduce((s,x)=>s+x.p.gross,0)),ui.period)}${kpi(t("deductions"),money(pays.reduce((s,x)=>s+x.p.deductions,0)),t("gosi"))}${kpi(t("totalNet"),money(pays.reduce((s,x)=>s+x.p.net,0)),t("net"))}${kpi(t("overtime"),num(pays.reduce((s,x)=>s+x.p.overtime,0)),t("overtimeMins"))}</div>
 <div class="grid cols2" style="margin-top:17px"><section class="card"><div class="cardHead"><h3>${t("payrollTitle")}</h3><span class="spacer"></span>
 <label>${t("period")}<input class="input" type="month" value="${ui.period}" onchange="ui.period=this.value;render()"></label>
 ${u.role==="hr"?`<button class="btn small gold" onclick="runPayroll()">${t("runPayroll")}</button>`:""}</div>
 <p class="muted">${t("gosiNote")}</p><div class="tableWrap"><table><thead><tr><th>${t("name")}</th><th>${t("basic")}</th><th>${t("gross")}</th><th>${t("deductions")}</th><th>${t("net")}</th><th>${t("actions")}</th></tr></thead><tbody>
 ${pays.map(({e,p})=>`<tr><td>${person(e)}</td><td>${money(p.basic)}</td><td>${money(p.gross)}</td><td>${money(p.deductions)}</td><td><b>${money(p.net)}</b></td><td><button class="btn small secondary" onclick="openPayslip(${e.id})">${t("payslip")}</button></td></tr>`).join("")}
 </tbody></table></div></section>
 <section class="card"><div class="cardHead"><h3>${t("payrollByDept")}</h3></div>${barChart(a.byDept.map(x=>({label:L(x.dept.nameEn,x.dept.nameAr),value:Math.round(x.net),display:money(x.net)})))}
 <p class="muted">${t("insightPayroll")}</p></section></div>`;
}
function viewPerformance(){
 const u=me();let goals=state.goals,reviews=state.reviews;
 if(u.role==="employee"){goals=goals.filter(g=>g.employeeId===u.id);reviews=reviews.filter(r=>r.employeeId===u.id)}
 if(u.role==="manager"){goals=goals.filter(g=>g.employeeId===u.id||emp(g.employeeId).managerId===u.id);reviews=reviews.filter(r=>r.employeeId===u.id||emp(r.employeeId).managerId===u.id)}
 return `<div class="grid cols2"><section class="card"><div class="cardHead"><h3>${t("goals")}</h3><span class="spacer"></span><button class="btn small" onclick="openGoalForm()">${t("addGoal")}</button></div>
 <div class="list">${goals.map(g=>{const e=emp(g.employeeId);return `<article class="listItem">${avatar(e)}<span style="flex:1"><b>${esc(L(g.titleEn,g.titleAr))}</b><p>${esc(L(e.nameEn,e.nameAr))} · ${t("targetDate")} ${g.target} · ${t(g.status)}</p>
 <div class="progress" style="margin:9px 0"><i style="width:${g.progress}%"></i></div>
 <input type="range" min="0" max="100" value="${g.progress}" onchange="updateGoal(${g.id},this.value)" aria-label="${t("progress")}"></span><b>${g.progress}%</b></article>`}).join("")||`<div class="empty">${t("noData")}</div>`}</div></section>
 <section class="card"><div class="cardHead"><h3>${t("reviews")}</h3><span class="spacer"></span>${u.role!=="employee"?`<button class="btn small gold" onclick="openReviewForm()">${t("addReview")}</button>`:""}</div>
 <div class="list">${reviews.map(r=>{const e=emp(r.employeeId);return `<article class="listItem">${avatar(e,"violet")}<span><b>${esc(L(e.nameEn,e.nameAr))} · ${"★".repeat(Math.round(r.rating))} ${r.rating}</b>
 <p>${esc(r.period)} · ${badge(r.status)}</p><p><b>${t("strengths")}:</b> ${esc(r.strengths)}<br><b>${t("growth")}:</b> ${esc(r.growth)}<br>${esc(r.summary)}</p></span></article>`}).join("")||`<div class="empty">${t("noData")}</div>`}</div></section></div>`;
}
function viewAnnouncements(){
 const u=me();
 return `<section class="card"><div class="cardHead"><h3>${t("announcements")}</h3><span class="spacer"></span>${u.role!=="employee"?`<button class="btn small" onclick="openAnnouncementForm()">${t("addAnnouncement")}</button>`:""}</div>
 <div class="grid cols3">${state.announcements.map(x=>`<article class="card deptCard"><span class="badge ${x.pinned?"amber":"blue"}">${x.pinned?t("pinned"):t("announcements")}</span><h3>${esc(L(x.titleEn,x.titleAr))}</h3><p class="muted">${esc(L(x.bodyEn,x.bodyAr))}</p><p class="muted">${x.date} · ${t("audience")}: ${esc(x.audience)}</p></article>`).join("")}</div></section>`;
}
function docStatus(d){if(!d.expiry)return"valid";const days=(new Date(d.expiry)-new Date())/86400000;return days<0?"expired":days<60?"expiring":"valid"}
function viewDocuments(){
 const u=me();let list=state.documents;
 if(u.role==="employee")list=list.filter(d=>d.employeeId===u.id);
 list=list.filter(d=>!ui.docSearch||[d.title,d.type,d.fileName,emp(d.employeeId).nameEn].join(" ").toLowerCase().includes(ui.docSearch.toLowerCase()));
 return `<section class="card"><div class="cardHead"><h3>${t("documents")}</h3><span class="badge blue">${t("metadataOnly")}</span><span class="spacer"></span><button class="btn small" onclick="openDocumentForm()">${t("addDocument")}</button></div>
 <div class="toolbar"><label class="grow">${t("search")}<input class="input" value="${esc(ui.docSearch)}" oninput="ui.docSearch=this.value;renderMainOnly()"></label></div>
 <div class="tableWrap"><table><thead><tr><th>${t("name")}</th><th>${t("docTitle")}</th><th>${t("docType")}</th><th>${t("fileName")}</th><th>${t("size")}</th><th>${t("expiry")}</th><th>${t("status")}</th></tr></thead><tbody>
 ${list.map(d=>`<tr><td>${person(emp(d.employeeId))}</td><td>${esc(d.title)}</td><td>${esc(d.type)}</td><td>${esc(d.fileName)}</td><td>${num(d.sizeKb)} KB</td><td>${d.expiry||"-"}</td><td>${badge(docStatus(d))}</td></tr>`).join("")}
 </tbody></table></div></section>`;
}
function orgNode(e){
 const children=state.employees.filter(x=>x.managerId===e.id);
 return `<li><div class="orgNode">${avatar(e)}<b>${esc(L(e.nameEn,e.nameAr))}</b><span>${esc(L(e.titleEn,e.titleAr))}<br>${esc(L(dept(e.deptId).nameEn,dept(e.deptId).nameAr))}</span></div>
 ${children.length?`<ul>${children.map(orgNode).join("")}</ul>`:""}</li>`;
}
function viewOrg(){
 const roots=state.employees.filter(e=>!e.managerId);
 return `<section class="card"><div class="cardHead"><h3>${t("orgTitle")}</h3><span class="badge">${state.employees.length} ${t("people")}</span></div>
 <div class="org"><ul>${roots.map(orgNode).join("")}</ul></div></section>`;
}
function viewAnalytics(){
 const a=analytics();
 return `<div class="grid kpis">${kpi(t("headcount"),num(a.total),t("departments"))}${kpi(t("attendanceRate"),a.rate+"%",t("present"))}${kpi(t("late"),num(a.late),num(a.lateMins)+" "+t("lateMins"))}${kpi(t("absent"),num(a.absent),t("attendanceRecords"))}${kpi(t("goalCompletion"),a.goalAvg+"%",t("goals"))}${kpi(t("payrollNet"),money(a.net),ui.period)}</div>
 <div class="grid cols2" style="margin-top:17px"><section class="card"><div class="cardHead"><h3>${t("attendanceTrend")}</h3></div>${lineChart(a.daily)}</section>
 <section class="card"><div class="cardHead"><h3>${t("headcountByDept")}</h3></div>${barChart(a.byDept.map(x=>({label:L(x.dept.nameEn,x.dept.nameAr),value:x.count})))}</section>
 <section class="card"><div class="cardHead"><h3>${t("leaveByType")}</h3></div>${donut(a.leaveTypes.map(x=>({label:t(x.type),value:x.days})))}</section>
 <section class="card"><div class="cardHead"><h3>${t("payrollByDept")}</h3></div>${barChart(a.byDept.map(x=>({label:L(x.dept.nameEn,x.dept.nameAr),value:Math.round(x.net),display:money(x.net)})))}</section>
 <section class="card"><div class="cardHead"><h3>${t("lateVsOvertime")}</h3></div>${barChart([{label:t("lateMins"),value:a.lateMins,color:"linear-gradient(90deg,#e11d48,#f59e0b)"},{label:t("overtimeMins"),value:a.overtime,color:"linear-gradient(90deg,#2563eb,#2dd4bf)"}])}</section>
 <section class="card"><div class="cardHead"><h3>${t("insights")}</h3></div><div class="list">${[t("insightRate"),t("insightPending"),t("insightPayroll"),t("insightGoals")].map(x=>`<article class="listItem"><span>✦</span><p style="margin:0">${x}</p></article>`).join("")}</div></section></div>`;
}
function viewNotifications(){
 const list=state.notifications.filter(n=>n.userId===state.userId).slice().reverse();
 return `<section class="card"><div class="cardHead"><h3>${t("notifications")}</h3><span class="badge amber">${list.filter(n=>!n.read).length} ${t("unread")}</span><span class="spacer"></span>
 <button class="btn small secondary" onclick="markAllRead()">${t("markAllRead")}</button></div><div class="list">
 ${list.map(n=>`<article class="listItem" style="${n.read?"opacity:.65":""}"><span>${n.read?"○":"🔔"}</span><span><b>${esc(L(n.titleEn,n.titleAr))}</b><p>${esc(L(n.bodyEn,n.bodyAr))} · ${n.date}</p></span>
 ${n.read?"":`<button class="btn small spacer" onclick="markRead(${n.id})">${t("markRead")}</button>`}</article>`).join("")||`<div class="empty">${t("noData")}</div>`}</div></section>`;
}
function viewGuide(){
 return `<div class="grid cols2"><section class="card"><div class="cardHead"><h3>${t("demoAccounts")}</h3></div><div class="list">
 ${[1,2,3].map(id=>{const e=emp(id);return `<article class="listItem">${avatar(e)}<span><b>${roleLabel(e.role)} · ${esc(L(e.nameEn,e.nameAr))}</b><p>${e.email}<br>${DEMO_PASSWORDS[e.role]}</p></span><button class="btn small spacer" onclick="demoLogin(${id})">${t("signIn")}</button></article>`}).join("")}</div>
 <div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:16px"><button class="btn secondary" onclick="resetDemo()">${t("resetDemo")}</button><button class="btn secondary" onclick="exportData()">${t("exportData")}</button></div></section>
 <section class="card"><div class="cardHead"><h3>${t("howItWorks")}</h3></div><p class="muted">${t("guideBody")}</p><p class="muted">${t("backendNote")}</p><p class="muted">${t("gosiNote")}</p>
 <p><b>${t("developedBy")} ${CREDIT_EN}</b><br><b>${CREDIT_AR}</b></p></section></div>`;
}

function render(){
 save();
 if(!state.userId||!me()){renderLogin();return}
 const views={dashboard:viewDashboard,employees:viewEmployees,departments:viewDepartments,shifts:viewShifts,attendance:viewAttendance,leave:viewLeave,payroll:viewPayroll,performance:viewPerformance,announcements:viewAnnouncements,documents:viewDocuments,org:viewOrg,analytics:viewAnalytics,notifications:viewNotifications,guide:viewGuide};
 document.getElementById("app").innerHTML=shell((views[state.view]||viewDashboard)());
 startClock();
}
function renderMainOnly(){
 const active=document.activeElement;const val=active?active.value:null;const start=active?active.selectionStart:null;
 render();
 const inputs=document.querySelectorAll("#viewRoot input, .search input");
 for(const input of inputs){if(input.value===val){input.focus();try{input.setSelectionRange(start,start)}catch(e){}break}}
}
let clockTimer=null;
function startClock(){
 clearInterval(clockTimer);
 const tick=()=>{const el=document.getElementById("liveClock");if(el)el.textContent=new Date().toLocaleTimeString(state.lang==="ar"?"ar-SA":"en-GB")};
 tick();clockTimer=setInterval(tick,1000);
}
function go(view){state.view=view;ui.sidebar=false;render();window.scrollTo({top:0,behavior:"smooth"})}
function toggleLang(){state.lang=state.lang==="ar"?"en":"ar";render()}
function toggleTheme(){state.theme=state.theme==="dark"?"light":"dark";render()}
function demoLogin(id){state.userId=id;state.view="dashboard";render();toast(t("welcome")+", "+L(me().nameEn,me().nameAr))}
function manualLogin(ev){ev.preventDefault();const email=document.getElementById("loginEmail").value.trim().toLowerCase();const pass=document.getElementById("loginPassword").value;
 const e=state.employees.find(x=>x.email===email);
 if(!e||DEMO_PASSWORDS[e.role]!==pass){toast(t("toastInvalid"));return}
 demoLogin(e.id)}
function logout(){state.userId=null;render()}
function notifyUser(userId,titleEn,titleAr,bodyEn,bodyAr){state.notifications.push({id:Math.max(0,...state.notifications.map(n=>n.id))+1,userId,titleEn,titleAr,bodyEn,bodyAr,read:false,date:iso(new Date())})}
function doCheckIn(){
 const u=me(),sh=shiftOf(u),nowDate=new Date(),d=iso(nowDate);let rec=todayRecord();
 if(rec&&rec.checkIn){toast(t("toastAlready"));return}
 const [h,m]=sh.start.split(":").map(Number);const start=new Date(nowDate);start.setHours(h,m,0,0);
 const rawLate=Math.max(0,Math.floor((nowDate-start)/60000));const late=Math.max(0,rawLate-sh.grace);
 const timeStr=nowDate.toTimeString().slice(0,5);
 if(rec){Object.assign(rec,{checkIn:timeStr,status:late?"late":"present",late,source:"Web demo"})}
 else state.attendance.push({id:Math.max(0,...state.attendance.map(a=>a.id))+1,employeeId:u.id,date:d,checkIn:timeStr,checkOut:null,status:late?"late":"present",late,overtime:0,early:0,worked:0,source:"Web demo"});
 render();toast(t("toastCheckedIn")+" · "+timeStr);
}
function doCheckOut(){
 const u=me(),sh=shiftOf(u),nowDate=new Date();const rec=todayRecord();
 if(!rec||!rec.checkIn||rec.checkOut){toast(t("toastAlready"));return}
 const [h,m]=sh.end.split(":").map(Number);const end=new Date(nowDate);end.setHours(h,m,0,0);
 const [ch,cm]=rec.checkIn.split(":").map(Number);const cin=new Date(nowDate);cin.setHours(ch,cm,0,0);
 rec.checkOut=nowDate.toTimeString().slice(0,5);
 rec.overtime=Math.max(0,Math.floor((nowDate-end)/60000));
 rec.early=nowDate<end?Math.floor((end-nowDate)/60000):0;
 rec.worked=Math.max(0,Math.floor((nowDate-cin)/60000)-sh.breakMins);
 render();toast(t("toastCheckedOut")+" · "+rec.checkOut);
}
function decideLeave(id,decision){
 const l=state.leave.find(x=>x.id===id);if(!l||l.status!=="pending")return;
 l.status=decision;const e=emp(l.employeeId);
 if(decision==="approved"&&l.type==="annual")e.annualBalance=Math.max(0,e.annualBalance-l.days);
 if(decision==="approved"&&l.type==="sick")e.sickBalance=Math.max(0,e.sickBalance-l.days);
 notifyUser(e.id,"Leave "+decision,"قرار الإجازة","Your leave request was "+decision+".","تم اتخاذ قرار بشأن طلب إجازتك.");
 render();toast(t("toastDecision"));
}
function cancelLeave(id){const l=state.leave.find(x=>x.id===id);if(l&&l.status==="pending")l.status="cancelled";render();toast(t("toastSaved"))}
function updateGoal(id,value){const g=state.goals.find(x=>x.id===id);g.progress=Number(value);g.status=g.progress>=100?"completed":"inProgress";render();toast(t("toastSaved"))}
function runPayroll(){const a=analytics();state.payrollRuns.push({period:ui.period,totalNet:Math.round(a.net),totalGross:Math.round(a.gross),date:iso(new Date()),by:state.userId});render();toast(t("toastPayroll")+" · "+money(a.net))}
function markRead(id){const n=state.notifications.find(x=>x.id===id);if(n)n.read=true;render()}
function markAllRead(){state.notifications.forEach(n=>{if(n.userId===state.userId)n.read=true});render()}
function resetDemo(){const lang=state.lang,theme=state.theme,userId=state.userId;state=seed();state.lang=lang;state.theme=theme;state.userId=userId;render();toast(t("toastReset"))}
function exportData(){const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="hr-demo-data.json";a.click();URL.revokeObjectURL(a.href)}
function openModal(title,body){
 document.getElementById("modalRoot").innerHTML=`<div class="modalBack" onclick="if(event.target===this)closeModal()"><section class="modal" role="dialog" aria-modal="true">
 <div class="modalHead"><h2>${title}</h2><button class="iconBtn close" onclick="closeModal()" aria-label="${t("close")}">×</button></div>${body}
 <p class="muted" style="font-size:.82rem;margin-top:16px">${t("demoData")} · ${t("developedBy")} ${state.lang==="ar"?CREDIT_AR:CREDIT_EN}</p></section></div>`;
}
function closeModal(){document.getElementById("modalRoot").innerHTML=""}
function formValue(id){return document.getElementById(id).value.trim()}
function employeeOptions(selected){return state.employees.map(e=>`<option value="${e.id}" ${selected===e.id?"selected":""}>${esc(L(e.nameEn,e.nameAr))} · ${esc(L(e.titleEn,e.titleAr))}</option>`).join("")}
function openEmployeeDetail(id){
 const e=emp(id),u=me(),reports=state.employees.filter(x=>x.managerId===e.id),p=payrollFor(e,ui.period);
 openModal(t("detail"),`<div style="display:flex;gap:16px;align-items:center;margin-bottom:16px">${avatar(e)}<span><h3 style="margin:0">${esc(L(e.nameEn,e.nameAr))}</h3><span class="muted">${esc(e.code)} · ${esc(L(e.titleEn,e.titleAr))} · ${roleLabel(e.role)}</span><br>${badge(e.status)}</span></div>
 <div class="grid cols2"><div class="list">
 <article class="listItem"><span><b>${t("department")}</b><p>${esc(L(dept(e.deptId).nameEn,dept(e.deptId).nameAr))} · ${esc(e.location)}</p></span></article>
 <article class="listItem"><span><b>${t("managerCol")}</b><p>${e.managerId?esc(L(emp(e.managerId).nameEn,emp(e.managerId).nameAr)):"-"}</p></span></article>
 <article class="listItem"><span><b>${t("shift")}</b><p>${esc(L(shiftOf(e).nameEn,shiftOf(e).nameAr))} ${shiftOf(e).start} ${t("to")} ${shiftOf(e).end}</p></span></article></div>
 <div class="list"><article class="listItem"><span><b>${t("email")}</b><p>${esc(e.email)}<br>${esc(e.phone)}</p></span></article>
 <article class="listItem"><span><b>${t("hireDate")}</b><p>${e.hireDate}</p></span></article>
 <article class="listItem"><span><b>${t("annualBalance")}</b><p>${e.annualBalance} ${t("days")} · ${t("sickBalance")} ${e.sickBalance} ${t("days")}</p></span></article></div></div>
 ${u.role!=="employee"||e.id===u.id?`<p style="margin-top:16px">${t("salary")}: <b>${money(e.salary)}</b> · ${t("net")}: <b>${money(p.net)}</b></p>`:""}
 <p class="muted">${t("directReports")}: ${reports.length?reports.map(r=>esc(L(r.nameEn,r.nameAr))).join(" · "):"-"}</p>
 <button class="btn" onclick="closeModal()">${t("close")}</button>`);
}
function openEmployeeForm(){
 openModal(t("addEmployee"),`<form class="formGrid" onsubmit="saveEmployee(event)">
 <label>${t("name")} EN<input class="input" id="fNameEn" required placeholder="Demo Person"></label>
 <label>${t("name")} AR<input class="input" id="fNameAr" placeholder="شخص تجريبي"></label>
 <label>${t("email")}<input class="input" id="fEmail" type="email" required placeholder="person@demo.local"></label>
 <label>${t("job")} EN<input class="input" id="fTitleEn" required placeholder="Data Analyst"></label>
 <label>${t("department")}<select class="input" id="fDept">${state.departments.map(d=>`<option value="${d.id}">${esc(L(d.nameEn,d.nameAr))}</option>`).join("")}</select></label>
 <label>${t("managerCol")}<select class="input" id="fManager"><option value="">-</option>${employeeOptions()}</select></label>
 <label>${t("shift")}<select class="input" id="fShift">${state.shifts.map(s=>`<option value="${s.id}">${esc(L(s.nameEn,s.nameAr))}</option>`).join("")}</select></label>
 <label>${t("role")}<select class="input" id="fRole"><option value="employee">${t("employee")}</option><option value="manager">${t("manager")}</option><option value="hr">${t("hr")}</option></select></label>
 <label>${t("salary")}<input class="input" id="fSalary" type="number" min="0" value="10000" required></label>
 <label>${t("location")}<input class="input" id="fLocation" value="Riyadh"></label>
 <div class="full" style="display:flex;gap:9px"><button class="btn">${t("save")}</button><button type="button" class="btn secondary" onclick="closeModal()">${t("cancel")}</button></div></form>`);
}
function saveEmployee(ev){ev.preventDefault();const id=Math.max(...state.employees.map(e=>e.id))+1;
 state.employees.push({id,code:"EMP-"+String(id).padStart(3,"0"),nameEn:formValue("fNameEn"),nameAr:formValue("fNameAr")||formValue("fNameEn"),titleEn:formValue("fTitleEn"),titleAr:formValue("fTitleEn"),deptId:Number(formValue("fDept")),managerId:formValue("fManager")?Number(formValue("fManager")):null,shiftId:Number(formValue("fShift")),salary:Number(formValue("fSalary")),role:formValue("fRole"),email:formValue("fEmail").toLowerCase(),phone:"+966500000000",hireDate:iso(new Date()),status:"active",annualBalance:21,sickBalance:15,otherAllow:0,location:formValue("fLocation")});
 closeModal();render();toast(t("toastSaved"))}
function openDepartmentForm(){
 openModal(t("addDepartment"),`<form class="formGrid" onsubmit="saveDepartment(event)">
 <label>${t("deptNameEn")}<input class="input" id="fDeptEn" required></label><label>${t("deptNameAr")}<input class="input" id="fDeptAr"></label>
 <label>${t("code")}<input class="input" id="fDeptCode" required placeholder="NEW"></label><label>${t("location")}<input class="input" id="fDeptLoc" value="Riyadh"></label>
 <label class="full">${t("budgetSar")}<input class="input" id="fDeptBudget" type="number" value="500000"></label>
 <div class="full"><button class="btn">${t("save")}</button></div></form>`);
}
function saveDepartment(ev){ev.preventDefault();state.departments.push({id:Math.max(...state.departments.map(d=>d.id))+1,nameEn:formValue("fDeptEn"),nameAr:formValue("fDeptAr")||formValue("fDeptEn"),code:formValue("fDeptCode").toUpperCase(),location:formValue("fDeptLoc"),budget:Number(formValue("fDeptBudget"))});closeModal();render();toast(t("toastSaved"))}
function openScheduleForm(){
 openModal(t("assignShift"),`<form class="formGrid" onsubmit="saveSchedule(event)">
 <label class="full">${t("name")}<select class="input" id="fSchedEmp">${employeeOptions()}</select></label>
 <label class="full">${t("shift")}<select class="input" id="fSchedShift">${state.shifts.map(s=>`<option value="${s.id}">${esc(L(s.nameEn,s.nameAr))} ${s.start} ${t("to")} ${s.end}</option>`).join("")}</select></label>
 <div class="full"><button class="btn">${t("save")}</button></div></form>`);
}
function saveSchedule(ev){ev.preventDefault();emp(Number(formValue("fSchedEmp"))).shiftId=Number(formValue("fSchedShift"));closeModal();render();toast(t("toastSaved"))}
function openLeaveForm(){
 const today=iso(new Date()),next=iso(addDays(new Date(),4));
 openModal(t("requestLeave"),`<form class="formGrid" onsubmit="saveLeave(event)">
 <label>${t("type")}<select class="input" id="fLeaveType">${["annual","sick","remote","unpaid","emergency"].map(x=>`<option value="${x}">${t(x)}</option>`).join("")}</select></label>
 <label>${t("days")}<input class="input" id="fLeaveDays" type="number" min="0.5" step="0.5" value="3" required></label>
 <label>${t("from")}<input class="input" id="fLeaveStart" type="date" value="${today}" required></label>
 <label>${t("to")}<input class="input" id="fLeaveEnd" type="date" value="${next}" required></label>
 <label class="full">${t("reason")}<textarea class="input" id="fLeaveReason" rows="3" placeholder="${t("reason")}"></textarea></label>
 <div class="full"><button class="btn">${t("submitRequest")}</button></div></form>`);
}
function saveLeave(ev){ev.preventDefault();const u=me();const days=Number(formValue("fLeaveDays"));const type=formValue("fLeaveType");
 if(type==="annual"&&days>u.annualBalance){toast(t("annualBalance")+": "+u.annualBalance);return}
 const l={id:Math.max(0,...state.leave.map(x=>x.id))+1,employeeId:u.id,type,start:formValue("fLeaveStart"),end:formValue("fLeaveEnd"),days,reason:formValue("fLeaveReason")||t(type),status:"pending"};
 state.leave.push(l);if(u.managerId)notifyUser(u.managerId,"New leave request","طلب إجازة جديد",u.nameEn+" requested leave.","طلب موظف إجازة جديدة.");
 closeModal();state.view="leave";render();toast(t("toastLeave"))}
function openPayslip(id){
 const e=emp(id),p=payrollFor(e,ui.period);
 const row=(label,value,cls="")=>`<div class="payRow ${cls}"><span>${label}</span><b>${money(value)}</b></div>`;
 openModal(t("payslip")+" · "+ui.period,`<div style="display:flex;gap:13px;align-items:center;margin-bottom:14px">${avatar(e)}<span><b>${esc(L(e.nameEn,e.nameAr))}</b><br><span class="muted">${esc(e.code)} · ${esc(L(e.titleEn,e.titleAr))}</span></span></div>
 <div class="payslip">${row(t("basic"),p.basic)}${row(t("housing"),p.housing)}${row(t("transport"),p.transport)}${row(t("otherAllow"),p.other)}
 ${row(t("overtimePay")+" ("+p.overtime+" "+t("overtimeMins")+")",p.overtimePay)}${row(t("gross"),p.gross)}
 ${row(t("lateDeduction")+" ("+p.late+" "+t("lateMins")+")",-p.lateDed)}${row(t("unpaidDeduction")+" ("+p.unpaid+" "+t("days")+")",-p.unpaidDed)}
 ${row(t("gosi"),-p.gosi)}${row(t("deductions"),p.deductions)}${row(t("net"),p.net,"total")}
 <p class="muted">${t("gosiEmployer")}: ${money(p.gosiEr)}<br>${t("gosiNote")}</p></div>
 <button class="btn" onclick="window.print()">${t("payslip")}</button> <button class="btn secondary" onclick="closeModal()">${t("close")}</button>`);
}
function openGoalForm(){
 openModal(t("addGoal"),`<form class="formGrid" onsubmit="saveGoal(event)">
 ${me().role!=="employee"?`<label class="full">${t("name")}<select class="input" id="fGoalEmp">${employeeOptions(state.userId)}</select></label>`:`<input type="hidden" id="fGoalEmp" value="${state.userId}">`}
 <label>${t("titleEn")}<input class="input" id="fGoalEn" required></label><label>${t("titleAr")}<input class="input" id="fGoalAr"></label>
 <label>${t("targetDate")}<input class="input" id="fGoalTarget" type="date" value="${iso(addDays(new Date(),30))}"></label>
 <label>${t("progress")} %<input class="input" id="fGoalProgress" type="number" min="0" max="100" value="0"></label>
 <div class="full"><button class="btn">${t("save")}</button></div></form>`);
}
function saveGoal(ev){ev.preventDefault();state.goals.push({id:Math.max(0,...state.goals.map(g=>g.id))+1,employeeId:Number(formValue("fGoalEmp")),titleEn:formValue("fGoalEn"),titleAr:formValue("fGoalAr")||formValue("fGoalEn"),target:formValue("fGoalTarget"),progress:Number(formValue("fGoalProgress")),status:"inProgress"});closeModal();render();toast(t("toastSaved"))}
function openReviewForm(){
 openModal(t("addReview"),`<form class="formGrid" onsubmit="saveReview(event)">
 <label class="full">${t("name")}<select class="input" id="fRevEmp">${employeeOptions()}</select></label>
 <label>${t("period")}<input class="input" id="fRevPeriod" value="2026 Q3"></label>
 <label>${t("rating")} / 5<input class="input" id="fRevRating" type="number" min="0" max="5" step="0.1" value="4.5"></label>
 <label class="full">${t("strengths")}<textarea class="input" id="fRevStrengths" rows="2"></textarea></label>
 <label class="full">${t("growth")}<textarea class="input" id="fRevGrowth" rows="2"></textarea></label>
 <label class="full">${t("summary")}<textarea class="input" id="fRevSummary" rows="2"></textarea></label>
 <div class="full"><button class="btn">${t("save")}</button></div></form>`);
}
function saveReview(ev){ev.preventDefault();state.reviews.push({id:Math.max(0,...state.reviews.map(r=>r.id))+1,employeeId:Number(formValue("fRevEmp")),reviewerId:state.userId,period:formValue("fRevPeriod"),rating:Number(formValue("fRevRating")),strengths:formValue("fRevStrengths"),growth:formValue("fRevGrowth"),summary:formValue("fRevSummary"),status:"completed"});
 notifyUser(Number(formValue("fRevEmp")),"Performance review added","تمت إضافة تقييم أداء","A new review is available.","يتوفر تقييم جديد.");closeModal();render();toast(t("toastSaved"))}
function openAnnouncementForm(){
 openModal(t("addAnnouncement"),`<form class="formGrid" onsubmit="saveAnnouncement(event)">
 <label>${t("titleEn")}<input class="input" id="fAnnEn" required></label><label>${t("titleAr")}<input class="input" id="fAnnAr"></label>
 <label class="full">${t("bodyEn")}<textarea class="input" id="fAnnBodyEn" rows="3"></textarea></label>
 <label class="full">${t("bodyAr")}<textarea class="input" id="fAnnBodyAr" rows="3"></textarea></label>
 <div class="full"><button class="btn">${t("save")}</button></div></form>`);
}
function saveAnnouncement(ev){ev.preventDefault();state.announcements.unshift({id:Math.max(0,...state.announcements.map(a=>a.id))+1,titleEn:formValue("fAnnEn"),titleAr:formValue("fAnnAr")||formValue("fAnnEn"),bodyEn:formValue("fAnnBodyEn"),bodyAr:formValue("fAnnBodyAr"),audience:"all",pinned:false,date:iso(new Date())});closeModal();render();toast(t("toastSaved"))}
function openDocumentForm(){
 openModal(t("addDocument"),`<form class="formGrid" onsubmit="saveDocument(event)">
 ${me().role!=="employee"?`<label class="full">${t("name")}<select class="input" id="fDocEmp">${employeeOptions(state.userId)}</select></label>`:`<input type="hidden" id="fDocEmp" value="${state.userId}">`}
 <label>${t("docTitle")}<input class="input" id="fDocTitle" required></label>
 <label>${t("docType")}<select class="input" id="fDocType"><option>contract</option><option>identity</option><option>education</option><option>policy</option><option>certificate</option></select></label>
 <label>${t("fileName")}<input class="input" id="fDocFile" value="document-demo.pdf"></label>
 <label>${t("expiry")}<input class="input" id="fDocExpiry" type="date"></label>
 <p class="muted full">${t("metadataOnly")}</p><div class="full"><button class="btn">${t("save")}</button></div></form>`);
}
function saveDocument(ev){ev.preventDefault();state.documents.unshift({id:Math.max(0,...state.documents.map(d=>d.id))+1,employeeId:Number(formValue("fDocEmp")),title:formValue("fDocTitle"),type:formValue("fDocType"),fileName:formValue("fDocFile"),sizeKb:128,expiry:formValue("fDocExpiry")});closeModal();render();toast(t("toastSaved"))}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
render();
