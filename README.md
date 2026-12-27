# Wasl (وصل) — Blood Donation Platform

![Wasl donor dashboard](Stage%204/evidence/Donor-Dashboard.png)

## 🩸 About

### Summary

Wasl is a platform that connects blood donors with patients or hospitals that need blood donations. The goal of the platform is to make it easier to find donors when a specific blood type is needed urgently.

Users can register as donors and add their blood type. When there is a request for a certain blood type, the system can identify suitable donors and send them notifications.

### Problem

Hospitals sometimes urgently need a specific blood type, but it can be difficult to quickly find available donors. This delay may affect patients who need blood transfusions.

### Proposed Solution

The Wasl platform helps solve this problem by creating a system where donors can register and store their blood type information. Hospitals or patients can search for donors with matching blood types, and in emergency cases, the platform can notify donors who match the request.

### Target Users

The platform is mainly intended for:

* Blood donors
* Hospitals
* Patients who need blood donations

---

## 🌐 Demo (GitHub Pages)

🌐 **Landing page:** https://lamisfaljabli.github.io/wasl/

🧪 **Try the demo app:** https://lamisfaljabli.github.io/wasl/app/

This is a **demo version with made-up data**. The real app is React + Flask + MySQL and needs a server and a database, which GitHub Pages cannot host. So for the demo, the front-end runs against a small in-browser fake of the back-end (`front-end/src/demoApi.js`). It follows the same routes and rules as `back-end/app.py`, but there is no real server, no e-mail and no shared data: everything is stored in your own browser and can be reset from the banner at the top of the page.

Demo accounts (password for all: `demo123`):

| | Donor | Patient | Hospital | Admin |
|---|---|---|---|---|
| **Email** | `donor@demo.com` | `patient@demo.com` | `hospital@demo.com` | `admin@demo.com` |
| **Password** | **`demo123`** | **`demo123`** | **`demo123`** | **`demo123`** |

Try the full flow: log in as the patient and request blood → as the hospital confirm the request and mark it urgent → as the donor book an appointment → as the hospital confirm the donation.

Build it yourself: `cd front-end && VITE_DEMO=true VITE_BASE=/wasl/app/ VITE_API_URL=https://wasl-demo.invalid/api npm run build`. The workflow in `.github/workflows/pages.yml` does this on every push to `main` and publishes the landing page (`docs/`) at the root with the demo app under `/app/`.

### Live Project Links

_Both now run on GitHub Pages as a demo with sample data (see above). The old Railway deployments are no longer running._

🌐 **Landing Page**  
https://lamisfaljabli.github.io/wasl/?v=2

🚀 **Live Application**  
https://lamisfaljabli.github.io/wasl/app/

📂 **GitHub Repository**  
https://github.com/Raneemts/wasl

---


## 👥 Team

| Name | Role | Responsibilities |
|----------------------|--------------------|------------------|
| Ahmed Khalid Al-Omani | UI/UX Designer | Design user interface and improve user experience |
| Amjad Khalid Al-Omani | Database Engineer | Design and manage database |
| Lamis Fahad Aljabli | Frontend Developer | Build UI and connect to backend |
| Raneem Tarik Alsaqat | Backend Developer | Implement logic and APIs |


---

## 🧭 Quick Navigation

Each stage has its own page. Open one below, then use the buttons at the top or bottom of the page to move to the next stage or back here.

| | Stage | What's inside |
|---|---|---|
| [![Stage 1](https://img.shields.io/badge/Stage_1-a0001c?style=for-the-badge)](Stage%201/README.md) | **Team & Idea** | Team formation, research and brainstorming, idea evaluation and the selected MVP concept |
| [![Stage 2](https://img.shields.io/badge/Stage_2-a0001c?style=for-the-badge)](Stage%202/README.md) | **Project Charter** | Project objectives, stakeholders and roles, scope, risks and the high-level plan |
| [![Stage 3](https://img.shields.io/badge/Stage_3-a0001c?style=for-the-badge)](Stage%203/README.md) | **Design & Architecture** | User stories, mockups, system architecture, API specifications, SCM and QA plans, and diagrams |
| [![Stage 4](https://img.shields.io/badge/Stage_4-a0001c?style=for-the-badge)](Stage%204/README.md) | **Sprints & Development** | Sprint planning, development execution, progress monitoring, sprint reviews and testing |
| [![Stage 5](https://img.shields.io/badge/Stage_5-a0001c?style=for-the-badge)](Stage%205/README.md) | **Project Closure** | Results summary, lessons learned, team retrospective and final deliverables |

