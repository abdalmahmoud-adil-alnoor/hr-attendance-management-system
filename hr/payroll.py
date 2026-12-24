"""Payroll calculations. Developer: Abdalmahmoud Adil Alnoor Suliman.

The social insurance line is a simplified illustrative estimate labelled
GOSI like in the interface. It is not an official filing calculation.
"""
from dataclasses import dataclass, asdict

@dataclass
class PayrollResult:
    basic: float; housing: float; transport: float; other_allowances: float
    overtime_pay: float; gross: float; late_deduction: float
    unpaid_leave_deduction: float; gosi_like_employee: float
    gosi_like_employer: float; total_deductions: float; net: float
    def to_dict(self): return {k: round(v, 2) for k, v in asdict(self).items()}

def calculate_payroll(basic, housing=None, transport=None, other_allowances=0,
                      overtime_minutes=0, late_minutes=0, unpaid_leave_days=0,
                      work_days=22, hours_per_day=8, gosi_rate=0.0975,
                      employer_rate=0.1175, cap=45000):
    basic = float(basic)
    if basic < 0: raise ValueError("Basic salary cannot be negative")
    housing = round(basic * 0.25, 2) if housing is None else float(housing)
    transport = round(min(basic * 0.10, 1000), 2) if transport is None else float(transport)
    other = float(other_allowances or 0)
    hourly = basic / (work_days * hours_per_day) if basic else 0
    overtime_pay = hourly * 1.5 * (float(overtime_minutes or 0) / 60)
    # Late time beyond grace is deducted at the plain hourly rate in this demo model.
    late_deduction = hourly * (float(late_minutes or 0) / 60)
    unpaid = (basic + housing + transport) / work_days * float(unpaid_leave_days or 0)
    contributory = min(basic + housing, cap)
    gosi_emp = contributory * gosi_rate
    gosi_er = contributory * employer_rate
    gross = basic + housing + transport + other + overtime_pay
    deductions = late_deduction + unpaid + gosi_emp
    return PayrollResult(basic, housing, transport, other, overtime_pay, gross,
                         late_deduction, unpaid, gosi_emp, gosi_er, deductions, gross - deductions)
