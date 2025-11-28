import React, { useState } from "react";


const StudentDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className={`sidebar ${isSidebarOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar-header">
          <div className="logo-circle">SD</div>
          <div>
            <div className="app-name">Student Dashboard</div>
            <div className="sidebar-version">Semester 5 · B.Tech</div>
          </div>
        </div>

        <div>
          <div className="nav-section-title">Main</div>
          <nav className="sidebar-nav">
            <button className="nav-item active">
              <span className="icon">📊</span>
              <span>Overview</span>
            </button>
            <button className="nav-item">
              <span className="icon">📚</span>
              <span>My Courses</span>
            </button>
            <button className="nav-item">
              <span className="icon">🧮</span>
              <span>Marks & Grades</span>
            </button>
            <button className="nav-item">
              <span className="icon">📅</span>
              <span>Calendar</span>
            </button>
          </nav>
        </div>

        <div>
          <div className="nav-section-title">Account</div>
          <nav className="sidebar-nav">
            <button className="nav-item">
              <span className="icon">⚙️</span>
              <span>Settings</span>
            </button>
            <button className="nav-item">
              <span className="icon">🚪</span>
              <span>Sign Out</span>
            </button>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="progress-badge">
            <span className="progress-dot"></span>
            <span>CGPA tracker · 78% complete</span>
          </div>
          <span>
            Keep attending classes and submitting assignments to stay on track
            this semester.
          </span>
        </div>
      </aside>

      {/* TOP BAR */}
      <header className="topbar">
        <div className="topbar-left">
          <button
            className="mobile-menu-btn"
            aria-label="Toggle menu"
            onClick={toggleSidebar}
          >
            ☰
          </button>
          <div className="topbar-title">
            <h1>Welcome back, Ananya 👋</h1>
            <span>Here’s what’s happening with your courses today.</span>
          </div>
        </div>

        <div className="topbar-search">
          <span role="img" aria-hidden="true">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search courses, marks, or announcements…"
          />
        </div>

        <div className="topbar-right">
          <button className="topbar-icon-btn" aria-label="Notifications">
            🔔
          </button>
          <div className="topbar-user">
            <div className="user-avatar">A</div>
            <div className="user-meta">
              <span className="name">Ananya Sharma</span>
              <span className="role">Computer Science · S5</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main">
        {/* QUICK STATS */}
        <div className="main-section-header">
          <h2>Quick Stats</h2>
          <span>Overview of your current semester</span>
        </div>

        <section className="stats-grid">
          <article className="card">
            <div className="card-header">
              <span className="card-title">Overall CGPA</span>
              <span className="card-pill">Semester 5</span>
            </div>
            <div className="card-main-value">8.4</div>
            <div className="card-sub">
              <span className="trend-up">▲ +0.3 vs last sem</span>
              <span>Target: 8.5</span>
            </div>
          </article>

          <article className="card">
            <div className="card-header">
              <span className="card-title">Attendance</span>
              <span className="card-pill">This month</span>
            </div>
            <div className="card-main-value">92%</div>
            <div className="card-sub">
              <span className="trend-up">▲ +4% vs last month</span>
              <span>Minimum: 75%</span>
            </div>
          </article>

          <article className="card">
            <div className="card-header">
              <span className="card-title">Active Courses</span>
              <span className="card-pill">Credits</span>
            </div>
            <div className="card-main-value">6</div>
            <div className="card-sub">
              <span>22 credits registered</span>
              <span className="trend-up">3 almost completed</span>
            </div>
          </article>

          <article className="card">
            <div className="card-header">
              <span className="card-title">Pending Tasks</span>
              <span className="card-pill">This week</span>
            </div>
            <div className="card-main-value">4</div>
            <div className="card-sub">
              <span className="trend-down">⚠ 1 due today</span>
              <span>3 due this week</span>
            </div>
          </article>
        </section>

        {/* COURSE & ACTIVITY GRID */}
        <section className="content-grid">
          <div className="subgrid">
            <article className="card">
              <div className="card-header-row">
                <h3>Current Courses</h3>
                <span>Marks & progress</span>
              </div>

              <div className="course-list">
                <div className="course-row">
                  <div className="course-name">
                    <span className="title">
                      Data Structures &amp; Algorithms
                    </span>
                    <span className="code">CS301 · 4 credits</span>
                  </div>
                  <span className="course-pill inprogress">In progress</span>
                  <span className="badge-grade">Midterm: 84%</span>
                  <span className="badge-grade">Current: A-</span>
                </div>

                <div className="course-row">
                  <div className="course-name">
                    <span className="title">Database Management Systems</span>
                    <span className="code">CS305 · 4 credits</span>
                  </div>
                  <span className="course-pill inprogress">In progress</span>
                  <span className="badge-grade">Midterm: 78%</span>
                  <span className="badge-grade">Current: B+</span>
                </div>

                <div className="course-row">
                  <div className="course-name">
                    <span className="title">Operating Systems</span>
                    <span className="code">CS307 · 4 credits</span>
                  </div>
                  <span className="course-pill inprogress">Lab due Fri</span>
                  <span className="badge-grade">Lab Avg: 88%</span>
                  <span className="badge-grade">Current: A</span>
                </div>

                <div className="course-row">
                  <div className="course-name">
                    <span className="title">Discrete Mathematics</span>
                    <span className="code">MA221 · 3 credits</span>
                  </div>
                  <span className="course-pill completed">Completed</span>
                  <span className="badge-grade">Final: 91%</span>
                  <span className="badge-grade">Grade: A</span>
                </div>
              </div>
            </article>
          </div>

          <div className="subgrid">
            <article className="card">
              <div className="card-header-row">
                <h3>Notifications</h3>
                <span>Latest updates</span>
              </div>

              <div className="notifications-list">
                <div className="notification-item">
                  <span className="dot dot-orange"></span>
                  <div className="item-main">
                    <span className="item-title">
                      Assignment 2 deadline moved
                    </span>
                    <div className="item-meta">
                      <span>DBMS · Prof. Mehta</span>
                      <span>Due: 30 Nov · 11:59 PM</span>
                    </div>
                  </div>
                </div>

                <div className="notification-item">
                  <span className="dot dot-blue"></span>
                  <div className="item-main">
                    <span className="item-title">New marks published</span>
                    <div className="item-meta">
                      <span>OS lab evaluation updated</span>
                      <span>Today · 10:24 AM</span>
                    </div>
                  </div>
                </div>

                <div className="notification-item">
                  <span className="dot dot-green"></span>
                  <div className="item-main">
                    <span className="item-title">Attendance warning cleared</span>
                    <div className="item-meta">
                      <span>Overall attendance now 80%</span>
                      <span>Yesterday</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card">
              <div className="card-header-row">
                <h3>Recent Activity</h3>
                <span>Last 7 days</span>
              </div>

              <div className="activity-list">
                <div className="activity-item">
                  <span className="dot dot-blue"></span>
                  <div className="item-main">
                    <span className="item-title">
                      Quiz completed: Sorting Algorithms
                    </span>
                    <div className="item-meta">
                      <span>DSA · Score: 9/10</span>
                      <span>2 hours ago</span>
                    </div>
                  </div>
                </div>

                <div className="activity-item">
                  <span className="dot dot-green"></span>
                  <div className="item-main">
                    <span className="item-title">
                      Lab submission: Process Scheduling
                    </span>
                    <div className="item-meta">
                      <span>OS · Lab 4 submitted</span>
                      <span>Yesterday · 9:32 PM</span>
                    </div>
                  </div>
                </div>

                <div className="activity-item">
                  <span className="dot dot-orange"></span>
                  <div className="item-main">
                    <span className="item-title">
                      Missed attendance: DBMS lecture
                    </span>
                    <div className="item-meta">
                      <span>Marked absent · Request leave?</span>
                      <span>Mon · 10:00 AM</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
};

export default StudentDashboard;
