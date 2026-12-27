<a id="top"></a>

<p align="center">

[![← Home](https://img.shields.io/badge/%E2%86%90_Home-0f0008?style=for-the-badge)](../README.md) [![← Stage 3](https://img.shields.io/badge/%E2%86%90_Stage_3-7b0014?style=for-the-badge)](../Stage%203/README.md) [![Stage 5: Project Closure →](https://img.shields.io/badge/Stage_5%3A_Project_Closure_%E2%86%92-a0001c?style=for-the-badge)](../Stage%205/README.md)

</p>

# Stage 4 — Sprint Planning & Development Execution

| # | On this page |
|:-:|---|
| 1 | [Sprint Planning (Task 0)](#1-sprint-planning-task-0) |
| 2 | [Development Execution (Task 1)](#2-development-execution-task-1) |
| 3 | [Monitoring Progress (Task 2)](#3-monitoring-progress-task-2) |
| 4 | [Sprint Reviews & Retrospectives (Task 3)](#4-sprint-reviews--retrospectives-task-3) |
| 5 | [Integration & QA Testing (Task 4)](#5-integration--qa-testing-task-4) |
| 6 | [Deliverables (Task 5)](#6-deliverables-task-5) |
| 7 | [Final Summary](#7-final-summary) |
| 8 | [Project Resources](#8-project-resources) |


<p align="right"><a href="#top">↑ Back to top</a></p>

## 1. Sprint Planning (Task 0)

<!-- We divided the work into two main sprints -->

To manage development effectively, the team divided the MVP work into two main sprints.

### Sprint Duration

- Each sprint duration: **2 weeks**

---

### Sprint 1 — Core Backend & Database

<!-- Focus on backend + database -->

**Goal:** Prepare backend structure and database design

| Task | Priority | Assigned To |
|------|----------|------------|
| Design database schema (ERD) | Must Have | Database Engineer |
| Setup backend project (Flask) | Must Have | Backend Developer |
| Implement authentication APIs | Must Have | Backend Developer |
| Define API endpoints | Must Have | Backend Developer |
| API Testing | Should Have | QA |

---

### Sprint 2 — Frontend & Integration

<!-- Focus on UI + integration -->

**Goal:** Prepare UI and system integration

| Task | Priority | Assigned To |
|------|----------|------------|
| Design UI mockups | Must Have | UI/UX |
| Build React structure | Must Have | Frontend |
| Connect frontend to APIs | Should Have | Frontend + Backend |
| Notification logic | Should Have | Backend |
| Integration testing | Should Have | QA |

---

### Task Prioritization

<!-- Using MoSCoW -->

The team used the **MoSCoW method**:

- **Must Have:** Registration, requests, donations
- **Should Have:** Filters, notifications
- **Could Have:** Extra features

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## 2. Development Execution (Task 1)

<!-- Initial implementation -->

During this stage, the team focused on **initial implementation and setup**.

### Work Completed

- Flask backend project initialized
- React frontend initialized
- MySQL database schema designed
- Initial API routes created
- Authentication structure prepared
- UI mockups created
- Manual functionality testing performed

---

### Source Control (SCM)

<!-- Git workflow -->

- GitHub repository created
- Feature branching strategy applied
- Pull request workflow defined

---

### Quality Assurance (QA)

<!-- Testing plan -->

- Manual testing strategy defined
- Manual functionality testing
- Integration testing plan prepared

---

### ⚠️ Execution Status

<!-- Important clarification -->

At the time of Stage 4 reporting, due to time constraints:

- Full implementation was **partially completed**
- However, **core setup, architecture, and planning were successfully achieved**
- The MVP is **deployed on Railway** and accessible via public URLs (see Section 8)

Remaining integration work (notifications, UI polish, and deployment) was completed during Stage 5 (see [Stage 5 — Project Closure](../Stage%205/README.md)).

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## 3. Monitoring Progress (Task 2)

<!-- Tracking progress -->

To monitor project progress, the team conducted regular meetings and reviewed development tasks throughout the sprint.

### Metrics Used

- Completion of planned features
- Progress against sprint objectives
- Resolution of identified issues
- Team feedback and meeting discussions

### Adjustments

Based on meeting feedback, several improvements and feature changes were identified:

- Improved email validation in registration
- Replaced region input with a dropdown list
- Added email notification requirements
- Enhanced UI/UX design and responsiveness
- Improved filtering experience with loading animations
- Added hospital verification requirements
- Clarified donation restrictions and user guidance

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## 4. Sprint Reviews & Retrospectives (Task 3)

<!-- Review + reflection -->

### Sprint Reviews

#### Meeting 1

Features and improvements discussed:

- Add hospitals to the system
- Implement donor points and rewards
- Automatically close fulfilled requests
- Add notification functionality

#### Meeting 2

No formal meeting notes were recorded.

#### Meeting 3

Requested improvements:

- Improve email validation in Sign Up
- Replace region text field with a dropdown list
- Display requests based on hospital city
- Send email notifications when hospitals approve requests
- Improve overall UI design

#### Meeting 4

Development feedback and enhancements:

- Keep users logged in after backend integration
- Expand page layouts
- Move navigation tabs to a side menu
- Improve text readability using black font color
- Add loading animations during filtering
- Enable email notifications
- Implement routing and footer
- Hide patient names and display hospital and location only
- Store authentication tokens
- Clarify donation limitations for users
- Improve UI/UX clarity
- Design a project logo
- Improve mobile responsiveness
- Disable blood type editing after registration

#### Meeting 5

Additional requirements:

- Improve labels in patient request forms
- Send notifications after donation confirmation
- Perform Gorilla Testing
- Add an Admin page for hospital verification

#### Meeting 6

No formal meeting notes were recorded.

#### Meeting 7

ADD LATER

---

### Sprint Retrospective

#### What Went Well

- Effective collaboration among team members
- Successful frontend and backend initialization
- Database design completed successfully
- Continuous feedback helped refine requirements

#### Challenges

- Limited development time
- Frontend-backend integration complexity
- Additional effort required for notification features
- Several UI improvements identified during development

#### Improvements for Future Iterations

- Begin implementation earlier
- Allocate more time for integration testing
- Finalize UI requirements before development
- Increase testing coverage before deployment

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## 5. Integration & QA Testing (Task 4)

<!-- Testing phase -->

### Testing Performed

The system was tested manually throughout development.

Testing included:

- Registration functionality
- Login functionality
- Search and filtering features
- User interface validation
- Database record verification

### Testing Evidence & Results

The following screenshots provide evidence of testing and implementation.

#### Home Page

![Home Page](evidence/homepage.png)

#### Registration Page

![Registration](evidence/register.png)

#### Login Page

![Login](evidence/login.png)

#### Donor Dashboard

![Donor Dashboard](evidence/Donor-Dashboard.png)

#### Search and Filter Functionality

![Search and Filter](evidence/filter.png)

#### Database Verification

![Database Records](evidence/database.png)

### Production Deployment

The application is deployed to a **public production environment** on [Railway](https://railway.app/), with automatic redeploys from the GitHub `main` branch.

| Component | Technology | Production URL |
|-----------|------------|----------------|
| Landing page | Static (docs) | [Landing page](https://lamisfaljabli.github.io/wasl/?v=2) |
| Live app | React (Vite) | [Live app](https://lamisfaljabli.github.io/wasl/app/) |
| Backend API | Flask | [API](https://wasl-production-05b9.up.railway.app/api/stats) |
| Database | MySQL | Railway-managed MySQL |

### Not Fully Completed (at Stage 4)

- Advanced automated testing

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## 6. Deliverables (Task 5)

<!-- Final outputs -->

- ✅ Sprint Planning Documentation
- ✅ GitHub Repository
- ✅ Database Schema (ERD)
- ✅ API Design
- ✅ Frontend & Backend Setup
- ✅ SCM Strategy
- ✅ QA Plan
- ✅ Production Deployment (Railway)

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## 7. Final Summary

<!-- Conclusion -->

The project successfully achieved:

- Agile sprint planning
- Clear task distribution
- System architecture design
- Backend and frontend initialization
- Database design
- Development workflow (SCM and QA)
- Public production deployment on Railway

Although some MVP features remain incomplete, the team delivered a working deployed application with a strong planning process and technical foundation.

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## 8. Project Resources

### Sprint Planning

Sprint planning activities are documented in Section 1 of this README.

### Source Repository

- [GitHub Repository](https://github.com/Raneemts/wasl)

### Bug Tracking

Issues and bugs were tracked during development meetings and testing sessions. Identified issues were resolved through team collaboration and updates pushed to GitHub repository

### Testing Evidence & Results

Testing screenshots are available in the `evidence` folder.

### Production Environment

The application runs in **production on Railway** and in **local development** for ongoing work.

**Production (Railway):**

- Landing page — https://lamisfaljabli.github.io/wasl/?v=2
- Live app (React frontend) — https://lamisfaljabli.github.io/wasl/app/
- Flask backend API — https://wasl-production-05b9.up.railway.app/api/stats
- MySQL database (Railway-managed)

**Local development:**

- React (Frontend)
- Flask (Backend)
- MySQL (Database)

Changes merged to `main` on GitHub are deployed automatically to Railway.

<p align="right"><a href="#top">↑ Back to top</a></p>

---

<p align="center">

[![← Home](https://img.shields.io/badge/%E2%86%90_Home-0f0008?style=for-the-badge)](../README.md) [![← Stage 3](https://img.shields.io/badge/%E2%86%90_Stage_3-7b0014?style=for-the-badge)](../Stage%203/README.md) [![Stage 5: Project Closure →](https://img.shields.io/badge/Stage_5%3A_Project_Closure_%E2%86%92-a0001c?style=for-the-badge)](../Stage%205/README.md)

</p>
