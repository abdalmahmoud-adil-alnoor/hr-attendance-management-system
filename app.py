#!/usr/bin/env python3
"""CLI entry point. Developer: Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان"""
import argparse, json
from hr.db import connect, init_db, seed_demo
from hr.service import HRService
from hr.server import serve

def main():
    parser=argparse.ArgumentParser(description="HR and Attendance Management System by Abdalmahmoud Adil Alnoor Suliman")
    sub=parser.add_subparsers(dest="cmd")
    s=sub.add_parser("serve",help="Start API and premium web app"); s.add_argument("--host",default="127.0.0.1"); s.add_argument("--port",type=int,default=8090); s.add_argument("--db",default="data/hr.db")
    sd=sub.add_parser("seed",help="Create fictional demo data"); sd.add_argument("--db",default="data/hr.db")
    a=sub.add_parser("analytics",help="Print analytics JSON"); a.add_argument("--db",default="data/hr.db")
    p=sub.add_parser("payroll",help="Run payroll for a period"); p.add_argument("--period"); p.add_argument("--db",default="data/hr.db")
    args=parser.parse_args()
    if args.cmd in (None,"serve"):
        serve(getattr(args,"host","127.0.0.1"),getattr(args,"port",8090),getattr(args,"db","data/hr.db")); return
    conn=connect(args.db); init_db(conn); seed_demo(conn); svc=HRService(conn)
    if args.cmd=="seed": print("Demo data ready. HR hr@demo.local / HrDemo123!  Manager manager@demo.local / ManagerDemo123!  Employee employee@demo.local / EmployeeDemo123!")
    elif args.cmd=="analytics": print(json.dumps(svc.analytics(),ensure_ascii=False,indent=2))
    elif args.cmd=="payroll":
        hr=svc.authenticate(svc.login("hr@demo.local","HrDemo123!")["token"])
        result=svc.run_payroll(hr,args.period); print(json.dumps({k:v for k,v in result.items() if k!="items"},indent=2))

if __name__=="__main__": main()
