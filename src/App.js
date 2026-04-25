import React, { useState } from 'react';

// --- MOCK DATA ---
const studentInfo = {
  name: "Aman Verma",
  major: "Information Technology",
  semester: "4th Semester",
  gpa: "8.5 CGPA",
  attendance: "85%"
};

const upcomingAssignments = [
  { id: 1, title: "React Frontend Project", due: "Tomorrow", subject: "Web Dev" },
  { id: 2, title: "Database Schema Design", due: "Friday", subject: "DBMS" },
  { id: 3, title: "Network Security Quiz", due: "Next Monday", subject: "Networking" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const menuItems = ["Dashboard", "Courses", "Grades", "Schedule", "Settings"];

  return (
    <div className="dashboard-container">
      
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">🎓 EduDash</div>
        {menuItems.map((item) => (
          <div
            key={item}
            className={`nav-item ${activeTab === item ? 'active' : ''}`}
            onClick={() => setActiveTab(item)}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="main-content">
        
        {/* Header */}
        <div className="header">
          <div>
            <p className="profile-info">{studentInfo.major} | {studentInfo.semester}</p>
          </div>
          <div className="alert-box">
            <strong>Alerts:</strong> 3 New Notifications
          </div>
        </div>

        {/* Dashboard Content */}
        {activeTab === "Dashboard" ? (
          <>
            {/* Stats Grid */}
            <div className="stats-grid">
              <div className="card">
                <h3 className="card-title">Current GPA</h3>
                <p className="card-value">{studentInfo.gpa}</p>
              </div>
              <div className="card">
                <h3 className="card-title">Attendance</h3>
                <p className="card-value">{studentInfo.attendance}</p>
              </div>
              <div className="card">
                <h3 className="card-title">Total Credits</h3>
                <p className="card-value">120</p>
              </div>
            </div>

            {/* Assignments Section */}
            <div className="card">
              <h3 className="card-title" style={{ fontSize: '18px', color: '#111827' }}>
                Upcoming Assignments
              </h3>
              <ul className="assignments-list">
                {upcomingAssignments.map((task) => (
                  <li key={task.id} className="assignment-item">
                    <div>
                      <p className="item-title">{task.title}</p>
                      <p className="item-subject">{task.subject}</p>
                    </div>
                    <span className="badge">Due: {task.due}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          /* Placeholder for other tabs */
          <div className="card">
            <h2>{activeTab} Page</h2>
            <p>This section is under development. You can add more components here.</p>
          </div>
        )}

      </div>
    </div>
  );
}
