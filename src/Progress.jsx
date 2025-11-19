import React, { useEffect, useRef } from "react";
import "./style.css";
import Chart from "chart.js/auto";

export default function Progress() {
  const attendanceRef = useRef(null);
  const scoresRef = useRef(null);
  const tasksRef = useRef(null);
  const gradeDistRef = useRef(null);

  useEffect(() => {
    // Attendance Chart
    const attendanceChart = new Chart(attendanceRef.current, {
      type: "line",
      data: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
        datasets: [
          {
            label: "Attendance %",
            data: [85, 89, 90, 92, 91, 92],
            borderColor: "#7c3aed",
            backgroundColor: "rgba(124, 58, 237, 0.15)",
            pointBackgroundColor: "#7c3aed",
            pointBorderColor: "#7c3aed",
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            pointRadius: 5,
          },
        ],
      },
      options: {
        plugins: {
          legend: {
            labels: {
              color: "#6b7280",
              font: { size: 14, weight: 600 },
            },
          },
        },
        scales: {
          x: {
            ticks: { color: "#6b7280" },
            grid: { color: "rgba(0,0,0,0.05)" },
          },
          y: {
            ticks: { color: "#6b7280" },
            grid: { color: "rgba(0,0,0,0.05)" },
            beginAtZero: true,
            max: 100,
          },
        },
      },
    });

    // Subject Scores Chart
    const scoresChart = new Chart(scoresRef.current, {
      type: "bar",
      data: {
        labels: ["DSA", "Web Dev", "Database", "AI/ML", "Cloud"],
        datasets: [
          {
            label: "Score",
            data: [8.5, 8.2, 9.0, 8.7, 8.2],
            backgroundColor: [
              "#7c3aed",
              "#06b6d4",
              "#10b981",
              "#f59e0b",
              "#ef4444",
            ],
            borderRadius: 5,
            barPercentage: 0.6,
          },
        ],
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: "#6b7280" } },
          y: { ticks: { color: "#6b7280" }, beginAtZero: true, max: 10 },
        },
      },
    });

    // Task Completion Doughnut Chart
    const tasksChart = new Chart(tasksRef.current, {
      type: "doughnut",
      data: {
        labels: ["Completed", "Pending"],
        datasets: [
          {
            data: [18, 2],
            backgroundColor: ["#10b981", "#f59e0b"],
            hoverOffset: 8,
          },
        ],
      },
      options: {
        plugins: {
          legend: { position: "bottom", labels: { color: "#6b7280" } },
        },
      },
    });

    // Grade Distribution Pie Chart
    const gradeChart = new Chart(gradeDistRef.current, {
      type: "pie",
      data: {
        labels: ["A", "B", "C", "D"],
        datasets: [
          {
            data: [45, 30, 15, 10],
            backgroundColor: ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"],
            hoverOffset: 8,
          },
        ],
      },
      options: {
        plugins: {
          legend: { position: "bottom", labels: { color: "#6b7280" } },
        },
      },
    });

    return () => {
      attendanceChart.destroy();
      scoresChart.destroy();
      tasksChart.destroy();
      gradeChart.destroy();
    };
  }, []);

  const remarks = [
    {
      author: "Dr. Smith",
      date: "Nov 15, 2024",
      text:
        "Excellent performance in data structures! Your approach to algorithm optimization is impressive. Keep up the great work.",
    },
    {
      author: "Prof. Johnson",
      date: "Nov 10, 2024",
      text:
        "Your web development project was well-structured. Consider adding more error handling in your code.",
    },
    {
      author: "Dr. Brown",
      date: "Nov 5, 2024",
      text:
        "Good participation in class discussions. Try to contribute more examples from your personal experience.",
    },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">👥</span>
            <span className="logo-text">EduConnect</span>
          </div>

          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/profile">Profile</a></li>
            <li><a href="/chat">Chat</a></li>
            <li><a className="active">Progress</a></li>
            <li><a href="/meetings">Meetings</a></li>
            <li><a className="logout-btn">Logout</a></li>
          </ul>
        </div>
      </nav>

      <main className="main-content">
        <div className="container">
          <h1 className="page-title">Academic Progress</h1>

          <div className="progress-stats">
            <div className="stat-box">
              <h3>Attendance</h3>
              <p className="stat-value">92%</p>
              <p className="stat-label">On track</p>
            </div>
            <div className="stat-box">
              <h3>Tasks Completed</h3>
              <p className="stat-value">18/20</p>
              <p className="stat-label">90% complete</p>
            </div>
            <div className="stat-box">
              <h3>Average Grade</h3>
              <p className="stat-value">8.5/10</p>
              <p className="stat-label">Excellent</p>
            </div>
            <div className="stat-box">
              <h3>Completion Rate</h3>
              <p className="stat-value">95%</p>
              <p className="stat-label">All courses</p>
            </div>
          </div>

          <div className="charts-grid">
            <div className="chart-card">
              <h2>Attendance Trend</h2>
              <canvas ref={attendanceRef} />
            </div>

            <div className="chart-card">
              <h2>Subject Scores</h2>
              <canvas ref={scoresRef} />
            </div>

            <div className="chart-card">
              <h2>Task Completion Status</h2>
              <canvas ref={tasksRef} />
            </div>

            <div className="chart-card">
              <h2>Overall Grade Distribution</h2>
              <canvas ref={gradeDistRef} />
            </div>
          </div>

          <section className="remarks-section">
            <h2>Faculty Remarks</h2>
            <div className="remarks-list">
              {remarks.map((r, i) => (
                <div className="remark-item" key={i}>
                  <div className="remark-header">
                    <strong>{r.author}</strong>
                    <span className="remark-date">{r.date}</span>
                  </div>
                  <p className="remark-text">{r.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
