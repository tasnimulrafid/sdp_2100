# Smart Study Companion

## Software Development Project-I (ECE-2100)

**Submitted by:**  
Md. Mobasseruzzaman Siam  
Md. Tasnimul Hasan Rafid  
Hasan Nasrullah  

**Department:** Electrical and Computer Engineering  
**Institution:** Rajshahi University of Engineering and Technology  
**Project Type:** Frontend web application  
**Technology Stack:** HTML5, CSS3, Vanilla JavaScript, Chart.js, localStorage  

---

# Acknowledgment

We would like to express our sincere gratitude to our course teacher and supervisor for guidance, support, and feedback throughout the development of this project. We are also thankful to the Department of Electrical and Computer Engineering, Rajshahi University of Engineering and Technology, for providing the opportunity to complete this software development project. This project helped us understand frontend design, modular JavaScript development, browser-based storage, responsive interface design, and project documentation.

---

# Abstract

Smart Study Companion is a browser-based study productivity web application designed to help students organize their study routine, manage tasks, track focus sessions, use study timers, and visualize progress. The project is implemented using HTML5, CSS3, and vanilla JavaScript, with Chart.js used for data visualization. Since the application has no backend server, all data is stored locally in the browser using localStorage.

The system contains multiple modules: landing page, login/signup simulation, study timer, focus tracker, progress analytics, task manager, developer information page, and project overview page. The timer module includes stopwatch, Pomodoro, and countdown modes. The focus tracker records subject-wise study sessions and displays charts. The task manager supports task creation, editing, deletion, completion, and actual study time entry. The progress module combines saved study data and presents weekly or monthly analytics.

The project emphasizes usability, clean interface design, modular code structure, local data persistence, and responsive layout for different device sizes. It is suitable as an academic frontend development project and demonstrates the practical use of core web technologies.

---

# Table of Contents

| Content | Page |
| --- | --- |
| Abstract |  |
| Chapter 1: Introduction |  |
| 1.1 Introduction |  |
| 1.2 Problem Statement |  |
| 1.3 Project Objectives and Outcomes |  |
| 1.4 Significance of the Study |  |
| 1.5 Scope of the Project |  |
| Chapter 2: Requirements and Tools |  |
| 2.1 Introduction |  |
| 2.3 Software Requirements |  |
| 2.4 Programming Languages and Frameworks |  |
| 2.5 Development Tools |  |
| 2.6 System Architecture Overview |  |
| Chapter 3: System Implementation |  |
| 3.1 Introduction |  |
| 3.2 Module-wise Implementation |  |
| 3.3 Frontend Feature Implementation |  |
| Chapter 4: Project Management and Participation |  |
| 4.1 Development Methodology |  |
| 4.2 Timeline / Gantt Chart |  |
| 4.3 Team Roles and Contributions |  |
| 4.4 Attendance and Participation |  |
| Chapter 5: References |  |
| Chapter 6: Appendices |  |
| Appendix A: Source Code / GitHub Link |  |
| Appendix B: Additional Screenshots |  |
| Appendix C: User Manual |  |

---

# List of Figures

| Figure No. | Figure Title | Suggested Placement |
| --- | --- | --- |
| Figure 1.1 | Home page of Smart Study Companion | Chapter 1, Section 1.1 |
| Figure 1.2 | Main features section on the home page | Chapter 1, Section 1.5 |
| Figure 3.1 | Login interface | Chapter 3, Authentication module |
| Figure 3.2 | Signup / demo account interface | Chapter 3, Authentication module |
| Figure 3.3 | Study timer page | Chapter 3, Timer module |
| Figure 3.4 | Focus tracker page with statistics and charts | Chapter 3, Focus tracker module |
| Figure 3.5 | Task management page | Chapter 3, Task manager module |
| Figure 3.6 | Task completion actual-time modal | Chapter 3, Task and focus integration |
| Figure 3.7 | Weekly progress analytics page | Chapter 3, Progress module |
| Figure 3.8 | Monthly progress analytics page | Chapter 3, Progress module |
| Figure 3.9 | Project overview documentation page | Chapter 3, Documentation and project explanation |
| Figure 3.10 | Responsive mobile navigation menu | Chapter 3, Responsive design implementation |
| Figure B.1 | Developer/team page | Appendix B |
| Figure B.2 | Mobile home hero after responsive fixes | Appendix B |

Recommended screenshot count: **14 screenshots total**.

---

# List of Tables

| Table No. | Table Title | Suggested Placement |
| --- | --- | --- |
| Table 2.1 | Software requirements | Chapter 2, Section 2.3 |
| Table 2.2 | Programming languages and frameworks | Chapter 2, Section 2.4 |
| Table 2.3 | Development tools | Chapter 2, Section 2.5 |
| Table 2.4 | localStorage data keys | Chapter 2, Section 2.6 |
| Table 3.1 | Module-wise implementation summary | Chapter 3, Section 3.2 |
| Table 4.1 | Team roles and contributions | Chapter 4, Section 4.3 |
| Table 4.2 | Attendance and participation | Chapter 4, Section 4.4 |

---

# Chapter 1: Introduction

## 1.1 Introduction

Smart Study Companion is a student-focused web application that helps users manage their study activities in a simple and organized way. Students often need multiple tools to track time, manage tasks, and monitor progress. This project combines those features into a single browser-based application.

The application includes study timers, focus tracking, progress charts, task management, and user interface pages for login, project overview, and team information. The design uses a soft academic visual style with cards, badges, navigation, and responsive layouts.

**Insert Figure 1.1 here:** Home page of Smart Study Companion (`index.html`, desktop view).

## 1.2 Problem Statement

Many students struggle to maintain consistent study habits because they do not have a simple way to track study time, organize tasks, and observe productivity trends. Using separate tools for timers, task lists, and progress charts can be inconvenient and distracting. A lightweight integrated solution can help students plan and review study sessions more effectively.

The problem addressed by this project is the lack of a simple, centralized, and visually clear study management tool for students.

## 1.3 Project Objectives and Outcomes

The main objectives of the project are:

- To design a clean and user-friendly frontend interface for students.
- To implement study timer tools such as stopwatch, Pomodoro timer, and countdown timer.
- To create a focus tracking system where users can record subject-wise study sessions.
- To create a task manager with estimated and actual time tracking.
- To visualize study progress using charts.
- To store user data locally using browser localStorage.
- To make the website responsive for laptop, tablet, and mobile screens.
- To document the project structure and implementation clearly.

Expected outcomes:

- A complete frontend web application.
- Modular JavaScript files for different features.
- A single shared CSS design system.
- Browser-based persistence using localStorage.
- Responsive navigation and page layouts.
- Project documentation in both Markdown and HTML format.

## 1.4 Significance of the Study

This project is significant because it demonstrates how basic web technologies can be used to build a practical productivity tool. It helps students understand frontend architecture, state management using localStorage, form validation, data visualization, modular scripting, responsive design, and project documentation.

The application also has real-world usefulness because students can use it to record study sessions, complete tasks, and review progress over time.

## 1.5 Scope of the Project

The scope of this project is limited to frontend development. It does not include a backend server, database server, real authentication system, or cloud synchronization. The application runs directly in a browser and stores data on the user's device.

Included features:

- Landing page
- Login/signup simulation
- Demo account
- Study timers
- Focus session tracker
- Task manager
- Progress analytics
- Developer/team page
- Project overview page
- Responsive mobile navigation

**Insert Figure 1.2 here:** Main feature section of `index.html`.

---

# Chapter 2: Requirements and Tools

## 2.1 Introduction

This chapter describes the software requirements, programming languages, frameworks, tools, and architecture used to develop Smart Study Companion. The project is intentionally lightweight and does not require backend installation.

## 2.3 Software Requirements

| Requirement | Description |
| --- | --- |
| Web browser | Google Chrome, Microsoft Edge, Firefox, or any modern browser |
| Internet connection | Required for Chart.js CDN and Google Fonts |
| Code editor | Visual Studio Code or similar editor |
| Local file system | Required to open and edit project files |
| Optional live server | Useful for previewing the static website |

## 2.4 Programming Languages and Frameworks

| Technology | Use in Project |
| --- | --- |
| HTML5 | Page structure and content |
| CSS3 | Styling, layout, responsive design, animations |
| JavaScript | Application logic and interactivity |
| Chart.js | Bar, doughnut, and line chart visualization |
| localStorage API | Browser-based data persistence |

This project does not use React, Vue, Angular, Node.js, PHP, Laravel, Django, or any backend framework.

## 2.5 Development Tools

| Tool | Purpose |
| --- | --- |
| Visual Studio Code | Code editing |
| Browser developer tools | Testing layout, localStorage, responsiveness |
| Git/GitHub | Optional source code version control |
| Markdown | Project documentation |

## 2.6 System Architecture Overview

Smart Study Companion follows a static multi-page frontend architecture. Each HTML page loads the shared stylesheet `css/style.css`. Most pages also load `js/app.js`, which exposes common helper functions through the global `window.SSC` object. Feature pages load their own JavaScript files after `app.js`.

Main architectural layers:

1. **Presentation layer:** HTML pages and CSS layout.
2. **Interaction layer:** JavaScript event listeners and DOM updates.
3. **Data layer:** Browser localStorage.
4. **Visualization layer:** Chart.js charts.

Data storage keys:

| localStorage Key | Purpose |
| --- | --- |
| `ssc_users` | Stores locally registered users |
| `ssc_current_user` | Stores the active logged-in user |
| `ssc_focus_sessions` | Stores focus session records |
| `ssc_tasks` | Stores task records |

---

# Chapter 3: System Implementation

## 3.1 Introduction

This chapter explains the implementation of the major modules of the Smart Study Companion website. The application is divided into separate HTML pages and JavaScript files to keep the code organized.

The main shared files are:

- `css/style.css`
- `js/app.js`

The page-specific JavaScript files are:

- `js/auth.js`
- `js/timer.js`
- `js/focus.js`
- `js/progress.js`
- `js/todo.js`

## 3.2 Module-wise Implementation

| Module | Files | Main Function |
| --- | --- | --- |
| Landing page | `index.html` | Introduces the application and links to features |
| Authentication | `login.html`, `js/auth.js` | Simulates login, signup, and demo account |
| Shared utilities | `js/app.js` | Storage, toasts, date helpers, navigation, logout |
| Timer | `timer.html`, `js/timer.js` | Stopwatch, Pomodoro, countdown |
| Focus tracker | `focus-tracker.html`, `js/focus.js` | Adds sessions, calculates stats, renders charts |
| Progress analytics | `progress.html`, `js/progress.js` | Weekly/monthly charts and study summaries |
| Task manager | `todo.html`, `js/todo.js` | CRUD operations, completion, actual time modal |
| Team page | `developers.html` | Developer cards and project information |
| Project documentation page | `project-overview.html` | In-app explanation of project architecture |

## 3.3 Frontend Feature Implementation

### 3.3.1 Landing Page

The landing page is implemented in `index.html`. It contains the navigation bar, hero section, feature cards, benefits section, call-to-action section, and footer. The hero section presents the main idea of the application and includes floating visual cards for timer, task, and weekly progress highlights.

The landing page was later improved for mobile screens by adjusting the hero floating cards so that they remain inside the illustration area.

### 3.3.2 Authentication Module

Authentication is implemented in `login.html` and `js/auth.js`. It is a frontend-only simulation. Signup data is stored in `ssc_users`, and the current logged-in user is stored in `ssc_current_user`.

The login form validates email and password fields. The signup form validates name, email, and password length. A demo account button creates a sample account and seeds sample focus session data.

**Insert Figure 3.1 here:** Login interface (`login.html`, Login tab).  
**Insert Figure 3.2 here:** Signup or demo account interface (`login.html`, Signup tab or demo button visible).

### 3.3.3 Timer Module

The timer module is implemented in `timer.html` and `js/timer.js`. It contains:

- Stopwatch timer for open-ended study sessions.
- Pomodoro timer for structured focus and break cycles.
- Countdown timer for custom fixed-duration sessions.

The countdown timer uses the Web Audio API to play a short sound when the timer ends. Timer data is not saved to localStorage.

**Insert Figure 3.3 here:** Timer page (`timer.html`).

### 3.3.4 Focus Tracker Module

The focus tracker is implemented in `focus-tracker.html` and `js/focus.js`. Users can enter subject, topic, and duration. Each session is saved as an object in `ssc_focus_sessions`.

The page calculates:

- Total study hours
- Number of sessions
- Average duration
- Top subject
- Recent session list
- Subject-wise bar chart
- Time distribution doughnut chart

User input is escaped before rendering to reduce risk from unsafe HTML injection.

**Insert Figure 3.4 here:** Focus tracker page with sample data (`focus-tracker.html`).

### 3.3.5 Task Manager Module

The task manager is implemented in `todo.html` and `js/todo.js`. It allows users to add, edit, delete, and complete tasks. Each task stores title, subject, estimated time, completion status, actual time, and dates.

When the user completes a task, a modal asks for actual time spent. If actual time is entered, it is saved to the task and also added as a focus session.

**Insert Figure 3.5 here:** Task manager page (`todo.html`).  
**Insert Figure 3.6 here:** Actual-time modal after completing a task (`todo.html`).

### 3.3.6 Progress Analytics Module

The progress module is implemented in `progress.html` and `js/progress.js`. It reads study data from focus sessions and completed tasks. It can show weekly or monthly progress.

The page calculates:

- Total hours
- Active days
- Daily average
- Current streak
- Daily study minutes

Charts are rendered with Chart.js.

**Insert Figure 3.7 here:** Weekly progress analytics (`progress.html`, Weekly selected).  
**Insert Figure 3.8 here:** Monthly progress analytics (`progress.html`, Monthly selected).

### 3.3.7 Project Overview Page

A new project documentation page, `project-overview.html`, was added. This page explains the project architecture, file structure, modules, data model, limitations, and recent improvements. It is connected in the main navigation after the Team option.

**Insert Figure 3.9 here:** Project overview page (`project-overview.html`).

### 3.3.8 Responsive Design and Mobile Navigation

The website uses media queries in `css/style.css` to support laptops, tablets, and mobile screens. The responsive update improved fixed grids, inline grid layouts, cards, stats, task rows, session rows, timers, modals, footer, and developer avatars.

The navigation bar was optimized for mobile screens. The hamburger menu now appears on the right side, opens a vertical mobile menu, animates when active, closes after link clicks, closes on outside click, and closes when the Escape key is pressed. It also updates `aria-expanded` for accessibility.

**Insert Figure 3.10 here:** Mobile navigation menu opened on `index.html` or any main page.

### 3.3.9 Developer Page

The developer page is implemented in `developers.html`. It displays team members, roles, short biographies, technology tags, and GitHub links. Team photos are stored in the `assets` folder.

**Insert Figure B.1 in Appendix B:** Developer/team page (`developers.html`).

### 3.3.10 Recent UI Fixes

During the latest development session, the home hero floating cards were fixed for mobile layout. The "Focus Timer" card and "3 tasks done today" card now stay inside the illustration container instead of being clipped.

**Insert Figure B.2 in Appendix B:** Mobile home hero showing corrected floating cards (`index.html`, mobile view).

---

# Chapter 4: Project Management and Participation

## 4.1 Development Methodology

The project follows a simple incremental development methodology. The team first identified the required student productivity features, then divided the application into independent frontend modules. Each module was implemented using separate HTML and JavaScript files while sharing a common stylesheet and utility script.

Development stages:

1. Requirement analysis
2. UI design and page layout
3. Module-wise JavaScript implementation
4. localStorage data persistence
5. Chart.js visualization
6. Responsive design improvement
7. Documentation and report preparation

## 4.2 Timeline / Gantt Chart

Suggested project timeline:

| Week | Work Completed |
| --- | --- |
| Week 1 | Project idea selection, requirement analysis |
| Week 2 | Landing page and design system |
| Week 3 | Login/signup and shared utility functions |
| Week 4 | Timer module |
| Week 5 | Focus tracker module |
| Week 6 | Task manager module |
| Week 7 | Progress analytics and charts |
| Week 8 | Developer page, project overview, responsive fixes, final documentation |

This table can be converted into a Gantt chart in Microsoft Word.

## 4.3 Team Roles and Contributions

| Team Member | Role | Contribution |
| --- | --- | --- |
| Md. Mobasseruzzaman Siam | Lead Developer and UI Designer | Visual design, layout, interface styling, component system |
| Md. Tasnimul Hasan Rafid | Logic and Data Layer Developer | JavaScript architecture, localStorage helpers, timer logic, focus tracking |
| Hasan Nasrullah | Feature Development and QA | Task management, progress page, responsive testing, content review |

## 4.4 Attendance and Participation

| Team Member | Participation Summary |
| --- | --- |
| Md. Mobasseruzzaman Siam | Participated in design, frontend structure, and page styling |
| Md. Tasnimul Hasan Rafid | Participated in JavaScript implementation and data handling |
| Hasan Nasrullah | Participated in feature testing, task module, and documentation |

---

# Chapter 5: References

1. MDN Web Docs, HTML documentation: https://developer.mozilla.org/
2. MDN Web Docs, CSS documentation: https://developer.mozilla.org/
3. MDN Web Docs, JavaScript documentation: https://developer.mozilla.org/
4. Chart.js documentation: https://www.chartjs.org/docs/latest/
5. Google Fonts: https://fonts.google.com/

---

# Chapter 6: Appendices

## Appendix A: Source Code / GitHub Link

Source code location:

```text
smart-study-companion-main/
```

GitHub link:

```text
Add your GitHub repository link here.
```

## Appendix B: Additional Screenshots

Add the following screenshots here:

- Figure B.1: Developer/team page (`developers.html`)
- Figure B.2: Mobile home hero with corrected floating cards (`index.html`, mobile view)

Optional additional screenshots:

- Mobile task page
- Mobile focus tracker page
- Project overview page lower sections
- Demo account data after login

## Appendix C: User Manual

### How to Run the Website

1. Open the project folder.
2. Open `index.html` in a modern web browser.
3. Use the navigation bar to move between pages.
4. For the best experience, use an internet connection so Chart.js and Google Fonts can load.

### How to Use the Application

1. Open `login.html`.
2. Create an account or use the demo account.
3. Open the Timer page to use stopwatch, Pomodoro, or countdown timers.
4. Open the Focus Tracker page to add subject-wise study sessions.
5. Open the Tasks page to add and complete tasks.
6. Open the Progress page to view weekly or monthly charts.
7. Open the Project page to understand the system structure.
8. Open the Team page to view developer information.

---

# Screenshot Integration Plan

Use **14 screenshots total** for a complete report. The table below shows exactly which page to capture and where to place it.

| No. | Screenshot Page | Capture What | Place In Report |
| --- | --- | --- | --- |
| 1 | `index.html` | Desktop home hero section with navigation | Chapter 1, Section 1.1, Figure 1.1 |
| 2 | `index.html` | Feature cards section showing Timer, Focus, Progress, Tasks | Chapter 1, Section 1.5, Figure 1.2 |
| 3 | `login.html` | Login form | Chapter 3, Authentication module, Figure 3.1 |
| 4 | `login.html` | Signup form or demo account button | Chapter 3, Authentication module, Figure 3.2 |
| 5 | `timer.html` | Full timer page with stopwatch, Pomodoro, countdown | Chapter 3, Timer module, Figure 3.3 |
| 6 | `focus-tracker.html` | Focus tracker after sample sessions are added | Chapter 3, Focus tracker module, Figure 3.4 |
| 7 | `todo.html` | Task manager with pending and completed task sections | Chapter 3, Task manager module, Figure 3.5 |
| 8 | `todo.html` | Actual-time modal after marking a task complete | Chapter 3, Task and focus integration, Figure 3.6 |
| 9 | `progress.html` | Weekly progress chart | Chapter 3, Progress module, Figure 3.7 |
| 10 | `progress.html` | Monthly progress chart | Chapter 3, Progress module, Figure 3.8 |
| 11 | `project-overview.html` | Top section of project overview page | Chapter 3, Documentation page, Figure 3.9 |
| 12 | `index.html` or any main page | Mobile navigation menu opened | Chapter 3, Responsive design, Figure 3.10 |
| 13 | `developers.html` | Developer/team cards | Appendix B, Figure B.1 |
| 14 | `index.html` mobile view | Hero illustration showing fixed floating cards | Appendix B, Figure B.2 |

Recommended screenshot sizes:

- Desktop screenshots: 1366 x 768 or 1440 x 900.
- Mobile screenshots: 390 x 844 or 412 x 915.
- Crop only if necessary, but keep page title/navigation visible for context.

Important: before capturing Focus, Todo, and Progress screenshots, use the demo account or add sample sessions/tasks so the charts and lists are not empty.
