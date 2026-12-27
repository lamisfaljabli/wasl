<a id="top"></a>

<p align="center">

[![← Home](https://img.shields.io/badge/%E2%86%90_Home-0f0008?style=for-the-badge)](../README.md) [![← Stage 2](https://img.shields.io/badge/%E2%86%90_Stage_2-7b0014?style=for-the-badge)](../Stage%202/README.md) [![Stage 4: Sprints & Development →](https://img.shields.io/badge/Stage_4%3A_Sprints_%26_Development_%E2%86%92-a0001c?style=for-the-badge)](../Stage%204/README.md)

</p>

# Stage 3

| # | On this page |
|:-:|---|
| 1 | [Stage 3 — User Stories & Mockups](#stage-3--user-stories--mockups) |
| 2 | [Stage 3 — System Architecture](#stage-3--system-architecture) |
| 3 | [Stage 3 — API Specifications](#stage-3--api-specifications) |
| 4 | [SCM and QA Plans](#scm-and-qa-plans) |
| 5 | [Technical Justifications](#technical-justifications) |
| 6 | [Attached Diagrams and Supporting Files](#attached-diagrams-and-supporting-files) |

<p align="right"><a href="#top">↑ Back to top</a></p>

## Stage 3 — User Stories & Mockups
 
### MoSCoW Priority Key
 
| Label | Meaning |
|-------|---------|
| `Must Have` | Core — MVP cannot ship without this |
| `Should Have` | Important but can be deferred |
| `Could Have` | Nice-to-have, raises project quality |
| `Won't Have` | Out of scope for MVP |
 
---
 
### 👤 User 1 — Patient Family (Blood Requester)
 
| Priority | User Story |
|----------|------------|
| `Must Have` | As a patient family member, I want to create a blood donation request with blood type, bag count, hospital, and urgency level, so that I can reach matching donors quickly. |
| `Must Have` | As a patient family member, I want to set the urgency level (normal / urgent), so that critical cases are handled with priority. |
| `Must Have` | As a patient family member, I want to track my request status in real time, so that I know how many donors have responded and how many bags are still needed. |
| `Must Have` | As a patient family member, I want to receive a notification when a donor accepts or the request is fulfilled, so that I am immediately informed. |
| `Should Have` | As a patient family member, I want to edit or cancel an active request, so that I can update the information if the situation changes. |
| `Could Have` | As a patient family member, I want to share the request via WhatsApp, so that I can reach donors outside the app. |
| `Could Have` | As a patient family member, I want to view my past requests, so that I can track the patient's donation history. |
 
---
 
### 🏥 User 2 — Hospital
 
| Priority | User Story |
|----------|------------|
| `Must Have` | As a hospital, I want to register an official account with name, location, and contact info, so that I can manage blood donation cases reliably. |
| `Must Have` | As a hospital, I want to view all active blood requests with blood type, status, and donor count, so that I can monitor and coordinate responses. |
| `Must Have` | As a hospital, I want to confirm a donation was completed, so that the case status updates automatically for all users. |
| `Must Have` | As a hospital, I want to accept, close, or update cases, so that I have full control over each request's lifecycle. |
| `Should Have` | As a hospital, I want to view full case details including patient name and donor list, so that I can manage the medical file accurately. |
| `Could Have` | As a hospital, I want a statistics dashboard showing donation counts and most-requested blood types, so that I can plan proactively. |
 
---
 
### 🩸 User 3 — Donor
 
| Priority | User Story |
|----------|------------|
| `Must Have` | As a donor, I want to register with my blood type and city, so that the system can match me to nearby relevant cases. |
| `Must Have` | As a donor, I want to browse available blood cases with blood type, hospital, and distance, so that I can choose the most suitable case. |
| `Must Have` | As a donor, I want to press "I want to donate" on a case, so that the hospital is notified of my intent. |
| `Must Have` | As a donor, I want to receive an instant notification when a case matching my blood type is posted, so that I can respond quickly. |
| `Should Have` | As a donor, I want to filter cases by blood type or city, so that I only see relevant cases. |
| `Should Have` | As a donor, I want to view my donation history, so that I can track my contributions over time. |
| `Could Have` | As a donor, I want to earn points for every donation, so that I feel appreciated and stay motivated. |
| `Won't Have` | As a donor, I want to receive payment for donating — *out of scope (fully voluntary platform)*. |
 
---
 
### Priority Summary
 
| Priority | Feature | User |
|----------|---------|------|
| `Must Have` | Create blood request + set urgency | Patient Family |
| `Must Have` | Track request progress in real time | Patient Family |
| `Must Have` | Notifications (donor accepted / case complete) | Patient Family + Donor |
| `Must Have` | Hospital account registration | Hospital |
| `Must Have` | View & manage cases + confirm donation | Hospital |
| `Must Have` | Donor registration with blood type | Donor |
| `Must Have` | Browse cases + donate button | Donor |
| `Must Have` | Real-time notifications for matching cases | Donor |
| `Should Have` | Edit / cancel request | Patient Family |
| `Should Have` | Full case details | Hospital |
| `Should Have` | Filter cases + donation history | Donor |
| `Could Have` | Share request via WhatsApp | Patient Family |
| `Could Have` | Statistics dashboard | Hospital |
| `Could Have` | Points system | Donor |
| `Won't Have` | Payment for donation | All |
 
---
 
### Mockups
 
Three main screens were designed for the MVP:
 
- **Donor Home** — Case cards with blood type badge, progress bar, urgency tag, distance, and donate button
- **Patient Family — New Request Form** — Blood type grid selector, bag count, hospital name, contact number, urgency toggle
- **Hospital Dashboard** — Stats grid (active cases, monthly donations, most-requested type, completion rate) + case list with confirm button
> Interactive mockups are described above; the deployed web app is linked in the [main README](../README.md).

---
 
*Wasl — Connecting donors with those who need them most.*
---


<p align="right"><a href="#top">↑ Back to top</a></p>

## Stage 3 — System Architecture

The Wasl system follows a client-server architecture designed for real-time interaction between users (donors, patient families, and hospitals).

> **Implementation note:** Early planning considered a React Native mobile app with Node.js/Express and Firebase push notifications. The delivered MVP uses the stack described in [Technical Justifications](#technical-justifications) below.

The web application (front-end) is built with **React (Vite)** and serves as the interface for all users. It communicates with the back-end through RESTful API requests.

The back-end is built using **Python (Flask)**, which handles business logic such as creating blood requests, matching donors, managing case status, and sending notifications.

A centralized database (**MySQL**) stores all system data, including users, blood requests, and donations.

**In-app notifications** and **email alerts** (via Resend in production, SMTP for local development) notify matching donors when urgent cases are confirmed and keep patients updated on request progress.

Data flows as follows:  
Users interact with the web app → requests are sent to the back-end → data is processed and stored in the database → in-app and email notifications are triggered → updates are reflected back in the app.
---


<p align="right"><a href="#top">↑ Back to top</a></p>

## Stage 3 — API Specifications

The Wasl system exposes a set of RESTful API endpoints to handle user actions such as creating requests, donating, and managing cases.

---

### 🔐 Auth Endpoints

#### POST /api/auth/register

Registers a new user (donor, patient family, or hospital)

**Request Body:**

```json
{
  "name": "Lamis",
  "email": "Lamis@email.com",
  "password": "123456",
  "role": "donor",
  "blood_type": "A+",
  "city": "Riyadh"
}
```

**Response:**

```json
{
  "message": "User registered successfully"
}
```

---

#### POST /api/auth/login

**Request Body:**

```json
{
  "email": "Lamis@email.com",
  "password": "123456"
}
```

**Response:**

```json
{
  "token": "JWT_TOKEN"
}
```

---

### 🩸 Request Endpoints

#### POST /api/requests

Create a new blood request

**Request Body:**

```json
{
  "patient_name": "Ahmed",
  "blood_type": "O+",
  "bags_needed": 3,
  "city": "Riyadh",
  "urgency": "urgent"
}
```

**Response:**

```json
{
  "message": "Request created",
  "request_id": 101
}
```

---

#### GET /api/requests

Get all active requests

**Response:**

```json
[
  {
    "id": 101,
    "blood_type": "O+",
    "bags_needed": 3,
    "donated_count": 1,
    "status": "active"
  }
]
```

---

### 🤝 Donation Endpoints

#### POST /api/donations

Donor volunteers to donate

**Request Body:**

```json
{
  "request_id": 101
}
```

**Response:**

```json
{
  "message": "Donation registered"
}
```

---

#### PATCH /api/donations/:id/confirm

Hospital confirms donation

**Response:**

```json
{
  "message": "Donation confirmed, case updated"
}
```


<p align="right"><a href="#top">↑ Back to top</a></p>

## SCM and QA Plans

### Source Control Management (SCM)

The project uses Git and GitHub for version control and collaboration.

- Each team member works on a separate branch to avoid conflicts
- Changes are merged into the main branch using pull requests
- Code is reviewed before merging to ensure quality
- Clear and meaningful commit messages are used to track progress

This approach helps maintain organized development and prevents code conflicts.

---

### Quality Assurance (QA)

To ensure system reliability and correctness, several testing methods are applied:

- Unit Testing: Testing individual functions and components
- Integration Testing: Ensuring the frontend, backend, and database work together correctly
- Manual Testing: Verifying complete user flows such as creating requests and responding as a donor
- Bug Tracking: Identifying and fixing issues during development

Regular testing ensures the system works as expected and improves overall quality.

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## Technical Justifications

The following technologies were selected based on project requirements:

- React (Vite): Provides a fast and responsive user interface for the web application.
- Flask: Lightweight Python framework used to build RESTful APIs and application logic.
- MySQL: Suitable for structured relational data such as users, requests, and donation records.
- JWT Authentication: Provides secure user authentication and session management.
- Email Notifications: Used to notify donors about urgent blood requests that match their blood type.
- Railway: Used for cloud deployment and public access to the application.

These technologies were chosen because they are reliable, widely used, and suitable for building scalable real-time applications like Wasl.

---


<p align="right"><a href="#top">↑ Back to top</a></p>

## Attached Diagrams and Supporting Files

For easier navigation and evaluation, all required technical diagrams and supporting files are included below.

### System Architecture Diagram

![System Architecture Diagram](../arch_diagram.JPG)

### Data Flow Diagram

![Data Flow Diagram](../dataflow_diagram.png)

### UML / Class Diagram

![UML Class Diagram](../wasal_uml_1.png)

### Entity Relationship Diagram (ERD)

![ERD](../wasl_erd.jpeg)

### Sequence Diagram 1 — Patient Family Posts Request

![Sequence Diagram 1](../seq1_post_request_3.PNG)

### Sequence Diagram 2 — Donor Responds to Request

![Sequence Diagram 3](../sequence%20diagram3.jpeg)

### Sequence Diagram 3 — Hospital Confirms Donation

![Sequence Diagram 2](../seq2_donor_donates_3.jpeg)


These files provide complete visual documentation for system structure, workflow, and database design as required for Stage 3.

<p align="right"><a href="#top">↑ Back to top</a></p>

---

<p align="center">

[![← Home](https://img.shields.io/badge/%E2%86%90_Home-0f0008?style=for-the-badge)](../README.md) [![← Stage 2](https://img.shields.io/badge/%E2%86%90_Stage_2-7b0014?style=for-the-badge)](../Stage%202/README.md) [![Stage 4: Sprints & Development →](https://img.shields.io/badge/Stage_4%3A_Sprints_%26_Development_%E2%86%92-a0001c?style=for-the-badge)](../Stage%204/README.md)

</p>
