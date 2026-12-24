# HR and Attendance Management System

A premium bilingual people operations platform for employee records, attendance, leave approvals, payroll, performance, documents, organisation structure and HR analytics.

**Developed by Abdalmahmoud Adil Alnoor Suliman**

**عبدالمحمود عادل النور سليمان**

> Honest demo note: every person, salary, attendance record, leave request and document in the seed data is fictional demo data. No real personal data is included. The payroll social insurance line is a simplified illustrative GOSI like estimate only and is not an official filing calculation.

## Highlights

- Arabic RTL and English interface with one click language switching
- Premium responsive dashboard for desktop, tablet and phone
- One click demo accounts for employee, manager and HR Admin
- Python standard library backend with SQLite and no required packages
- Hashed passwords, expiring sessions and role based access
- Static live demo that works from local storage with no external services
- 42 documented features, 18 fictional demo employees and 6 departments
- Seeded snapshot metrics: 180 attendance records, 95.6 percent attendance rate, 3 pending leave requests and estimated net payroll of SAR 333,422 for the current demo period

## Demo accounts

| Role | Email | Password | What to explore |
| --- | --- | --- | --- |
| HR Admin | hr@demo.local | HrDemo123! | Full directory, payroll run, departments, analytics |
| Manager | manager@demo.local | ManagerDemo123! | Team schedule, approvals, reviews |
| Employee | employee@demo.local | EmployeeDemo123! | Live clock, leave request, payslip, goals |

The static demo also offers one click entry for each account, so typing is optional.

## Quick start

### Static live demo

Open `live-demo/index.html` in a browser, or serve the folder with any static host. Data is stored in browser local storage and can be reset from the Guide view.

### Full backend

```bash
python3 app.py serve --port 8090
```

Then open `http://127.0.0.1:8090`.

Useful commands:

```bash
python3 app.py seed
python3 app.py analytics
python3 app.py payroll
python3 -m unittest discover -s tests -v
```

## Feature list

1. Arabic RTL interface
2. English interface with instant toggle
3. Dark and light themes
4. One click demo accounts
5. Hashed password authentication
6. Expiring bearer sessions
7. Employee, manager and HR Admin roles
8. Searchable employee directory
9. Department and status filters
10. Employee detail view with manager and shift
11. Add employee workflow for HR Admin
12. Department cards with headcount, salary total and budget
13. Add department workflow
14. Shift patterns with grace and break minutes
15. Weekly schedule grid
16. Assign shift workflow
17. Live attendance clock
18. Check in action
19. Check out action
20. Late calculation after grace period
21. Overtime calculation after shift end
22. Worked and early leave minutes
23. Attendance search and status filters
24. Annual and sick leave balances
25. Leave request workflow
26. Manager and HR approval workflow
27. Leave rejection and cancellation
28. Leave overlap and balance validation
29. Payroll with basic salary and allowances
30. Overtime pay at one and a half times the hourly rate
31. Late and unpaid leave deductions
32. Simplified GOSI like employee and employer estimates
33. Detailed printable payslip view
34. Payroll run for a selected period
35. Goals with interactive progress
36. Performance reviews with ratings, strengths and growth areas
37. Announcements with pinned posts
38. Document metadata with expiry badges
39. Organisation chart from manager relationships
40. HR analytics charts for headcount, attendance, leave, payroll and late versus overtime
41. Notifications with read state
42. REST API, command line tools, demo export and demo reset

## How calculations work

### Attendance

- Late minutes count only after the shift grace period.
- Overtime minutes count after the scheduled shift end.
- Early leave minutes count when check out happens before shift end.
- Worked minutes subtract the configured break.
- Duplicate check in and check out actions for the same day are blocked.

### Leave

- Working days exclude Friday and Saturday in the demo calendar.
- Annual and sick requests validate the available balance.
- Overlapping pending or approved requests are blocked.
- Approval deducts the balance. Cancellation of an approved annual or sick request restores it in the backend.
- Only the direct manager or HR Admin can decide a request in the backend.

### Payroll

- Housing defaults to 25 percent of basic salary.
- Transport defaults to 10 percent of basic salary, capped at SAR 1,000.
- Other allowances are added when present.
- Overtime uses one and a half times the hourly rate.
- Late time and unpaid leave create transparent deductions.
- The GOSI like estimate uses 9.75 percent employee and 11.75 percent employer rates on basic plus housing, capped at SAR 45,000. This is simplified and illustrative only.

## REST API

All API routes except health and login require a bearer token returned by login.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Service health and developer credit |
| POST | `/api/login` | Sign in |
| POST | `/api/logout` | End session |
| GET | `/api/me` | Current user |
| GET | `/api/dashboard` | Dashboard bundle |
| GET | `/api/analytics` | HR analytics |
| GET and POST | `/api/departments` | List and create departments |
| GET and POST | `/api/shifts` | List and create shifts |
| GET and POST | `/api/employees` | Search, filter and create employees |
| GET and PATCH | `/api/employees/{id}` | Employee detail and update |
| GET | `/api/org-chart` | Organisation tree |
| GET and POST | `/api/schedules` | List and assign schedules |
| GET | `/api/attendance` | Attendance records with filters |
| POST | `/api/attendance/check-in` | Check in |
| POST | `/api/attendance/check-out` | Check out |
| GET and POST | `/api/leave` | List and request leave |
| POST | `/api/leave/{id}/decide` | Approve or reject leave |
| POST | `/api/leave/{id}/cancel` | Cancel leave |
| GET | `/api/payroll` | Payroll items by role and period |
| GET | `/api/payroll/preview/{id}` | Payroll preview for one employee |
| POST | `/api/payroll/run` | Run payroll as HR Admin |
| GET and POST | `/api/goals` | List and create goals |
| PATCH | `/api/goals/{id}/progress` | Update goal progress |
| GET and POST | `/api/reviews` | List and create reviews |
| GET and POST | `/api/announcements` | List and create announcements |
| GET and POST | `/api/documents` | Document metadata |
| GET | `/api/notifications` | Current user notifications |
| POST | `/api/notifications/{id}/read` | Mark notification read |

## Project structure

```text
hr-attendance-management-system/
  app.py
  make-assets.py
  hr/
    auth.py
    db.py
    payroll.py
    service.py
    server.py
  live-demo/
    index.html
    style.css
    app.js
    README.md
  assets/
    premium-preview.png
    premium-features.png
  tests/
  README.md
  LICENSE
```

The test file in the repository uses the Python test discovery naming convention. Run the command in Quick start and Python will find it automatically.

## Data model

SQLite tables cover departments, shifts, employees, users, sessions, schedules, attendance, leave requests, payroll items, reviews, goals, announcements, documents and notifications.

## Security notes

- Passwords use salted PBKDF2 hashing.
- Session tokens are stored only as hashes.
- Employee role users cannot see other employees salary fields in the directory API.
- Payroll, leave and attendance visibility is scoped by role.
- Demo credentials are public by design and must be changed before any real deployment.
- Document records are metadata only. No files are uploaded in the demo.

## Testing

The automated suite covers authentication, roles, directory privacy, departments, shifts, schedules, org chart, attendance calculations, check in and check out, leave balances and approvals, payroll calculations and caps, goals, reviews, announcements, documents, notifications, analytics, dashboard and static demo integrity.

```bash
python3 -m unittest discover -s tests -v
```

## Roadmap ideas

- Biometric and QR attendance integrations
- Email and mobile push notifications
- Official payroll localisation packs
- Recruitment and onboarding pipelines
- Shift swap requests
- Multi company tenancy

## License

MIT License. Copyright Abdalmahmoud Adil Alnoor Suliman.

Developed by **Abdalmahmoud Adil Alnoor Suliman** · **عبدالمحمود عادل النور سليمان**

## Portfolio

Project page: [HR and Attendance Management System by Abdalmahmoud Adil Alnoor Suliman](https://abdalmahmoud-adil.pages.dev/en/projects/hr-attendance-management-system/) · [Arabic project page](https://abdalmahmoud-adil.pages.dev/ar/projects/hr-attendance-management-system/) · [Portfolio](https://abdalmahmoud-adil.pages.dev/en/)
