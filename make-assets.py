#!/usr/bin/env python3
"""Generate premium preview images. Developer: Abdalmahmoud Adil Alnoor Suliman."""
from PIL import Image, ImageDraw, ImageFont
import os
ROOT=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(ROOT,"assets"); os.makedirs(OUT,exist_ok=True)
B="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; R="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
AR="/usr/share/fonts/truetype/noto/NotoKufiArabic-Bold.ttf"
def font(p,s): return ImageFont.truetype(p,s)
def rr(d,box,r,fill,outline=None,width=1): d.rounded_rectangle(box,radius=r,fill=fill,outline=outline,width=width)
def grad(im,top,bottom):
    w,h=im.size; d=ImageDraw.Draw(im)
    for y in range(h):
        t=y/h; d.line([(0,y),(w,y)],fill=tuple(int(top[i]+(bottom[i]-top[i])*t) for i in range(3)))
def credit(d,w,h,dark=False):
    c=(220,245,240) if dark else (90,110,105)
    d.text((48,h-58),"Developed by Abdalmahmoud Adil Alnoor Suliman",font=font(B,24),fill=c)
    t="عبدالمحمود عادل النور سليمان"; f=font(AR,26); tw=d.textlength(t,font=f)
    d.text((w-48-tw,h-62),t,font=f,fill=c)

def preview():
    W,H=1600,1000; im=Image.new("RGB",(W,H),(238,244,243)); grad(im,(6,47,44),(15,118,110)); d=ImageDraw.Draw(im)
    for (x,y,r,c) in [(1380,80,260,(20,184,166)),(120,860,200,(245,158,11))]:
        d.ellipse([x-r,y-r,x+r,y+r],fill=c)
    d.text((70,62),"HR and Attendance",font=font(B,68),fill="white")
    d.text((70,142),"Management System",font=font(B,68),fill=(153,246,228))
    d.text((70,232),"Premium bilingual people operations",font=font(R,30),fill=(215,245,239))
    d.text((70,274),"Attendance · Leave · Payroll · Performance · Analytics",font=font(B,25),fill="white")
    chips=["Arabic RTL + English","3 demo roles","18 demo employees","42 features"]
    x=70
    for chip in chips:
        w=int(d.textlength(chip,font=font(B,21)))+36; rr(d,[x,330,x+w,376],23,(255,255,255)); d.text((x+18,341),chip,font=font(B,21),fill=(11,79,74)); x+=w+14
    # dashboard mock
    rr(d,[70,425,1530,885],30,(255,255,255))
    rr(d,[70,425,330,885],30,(6,47,44)); d.rectangle([300,425,330,885],fill=(6,47,44))
    rr(d,[98,455,158,515],16,(255,255,255)); d.text((112,470),"HR",font=font(B,28),fill=(11,79,74))
    d.text((172,462),"People",font=font(B,24),fill="white"); d.text((172,492),"Premium demo",font=font(R,18),fill=(159,216,207))
    nav=["Dashboard","Employees","Attendance","Leave","Payroll","Analytics"]
    for i,n in enumerate(nav):
        y=545+i*52
        if i==0: rr(d,[94,y-7,306,y+36],13,(255,255,255))
        d.text((116,y),n,font=font(B,22),fill=(11,79,74) if i==0 else (201,235,229))
    kpis=[("Headcount","18"),("Attendance","95.6%"),("Pending leave","3"),("Net payroll","SAR 333k")]
    for i,(label,val) in enumerate(kpis):
        x=365+i*285; rr(d,[x,455,x+258,575],20,(244,248,247),(220,232,228),2)
        d.rectangle([x,455,x+7,575],fill=(245,158,11)); d.text((x+24,478),label,font=font(B,20),fill=(97,115,111)); d.text((x+24,510),val,font=font(B,38),fill=(18,33,31))
    # chart
    rr(d,[365,600,980,855],20,(244,248,247),(220,232,228),2)
    d.text((392,622),"Attendance trend",font=font(B,24),fill=(18,33,31))
    pts=[(410,790),(490,760),(570,775),(650,720),(730,735),(810,685),(900,665),(950,690)]
    d.line(pts,fill=(15,118,110),width=6,joint="curve")
    for x,y in pts: d.ellipse([x-9,y-9,x+9,y+9],fill=(245,158,11),outline="white",width=3)
    # donut + clock
    rr(d,[1010,600,1500,855],20,(6,47,44))
    d.text((1040,622),"Live attendance clock",font=font(B,24),fill="white")
    d.text((1040,662),"09:04:27",font=font(B,62),fill=(153,246,228))
    d.text((1040,742),"Flexible Core · 09:00 to 18:00",font=font(R,21),fill=(215,245,239))
    rr(d,[1040,782,1215,832],14,(245,158,11)); d.text((1072,795),"Check in",font=font(B,23),fill=(69,26,3))
    rr(d,[1235,782,1465,832],14,(255,255,255)); d.text((1258,795),"Request leave",font=font(B,22),fill=(11,79,74))
    credit(d,W,H,dark=True); im.save(os.path.join(OUT,"premium-preview.png"))

def features():
    W,H=1600,1000; im=Image.new("RGB",(W,H),(238,244,243)); d=ImageDraw.Draw(im)
    rr(d,[0,0,W,190],0,(6,47,44)); d.text((70,42),"One premium HR workspace",font=font(B,56),fill="white")
    d.text((70,118),"42 features · Arabic RTL and English · fictional demo data",font=font(R,27),fill=(190,233,225))
    cards=[("◷","Attendance clock","Check in and out with late grace, overtime and worked time"),
      ("✓","Leave approvals","Balances, overlap checks, manager and HR decisions"),
      ("$","Payroll and payslips","Allowances, deductions and simplified GOSI like estimate"),
      ("★","Performance","Goals with progress and structured reviews"),
      ("⌘","Org chart","Departments, managers, shifts and weekly schedules"),
      ("▥","HR analytics","Headcount, attendance, leave and payroll charts"),
      ("▤","Documents","Metadata, expiry badges and employee records"),
      ("!","Notifications","Approvals, reviews and system updates"),
      ("≡","Roles and API","Hashed auth, SQLite, REST API and command line tools")]
    for i,(ico,title,body) in enumerate(cards):
        col,row=i%3,i//3; x=70+col*500; y=235+row*215
        rr(d,[x,y,x+460,y+180],24,(255,255,255),(220,232,228),2)
        rr(d,[x+26,y+26,x+92,y+92],18,(204,251,241)); d.text((x+40,y+38),ico,font=font(B,34),fill=(11,79,74))
        d.text((x+112,y+34),title,font=font(B,27),fill=(18,33,31))
        # wrap body manually
        words=body.split(); lines=[]; line=""
        for wd in words:
            if d.textlength(line+" "+wd,font=font(R,21))>390: lines.append(line); line=wd
            else: line=(line+" "+wd).strip()
        lines.append(line)
        for j,ln in enumerate(lines[:3]): d.text((x+28,y+108+j*27),ln,font=font(R,21),fill=(97,115,111))
    credit(d,W,H); im.save(os.path.join(OUT,"premium-features.png"))

if __name__=="__main__":
    preview(); features(); print("Images written to assets")
