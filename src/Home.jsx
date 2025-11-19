import { useState } from "react";
import "./style.css";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">👥</span>
            <span className="logo-text">EduConnect</span>
          </div>

          {/* Hamburger Menu */}
          <div className="hamburger" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Navigation Links */}
          <ul className={`nav-links ${isOpen ? "open" : ""}`}>
            <li>
              <a href="/" className="active">Home</a>
            </li>
            <li>
              <a href="/profile">Profile</a>
            </li>
            <li>
              <a href="/chat">Chat</a>
            </li>
            <li>
              <a href="/progress">Progress</a>
            </li>
            <li>
              <a href="/meetings">Meetings</a>
            </li>
            <li>
              <a href="/users" style={{ fontWeight: "600", color: "purple" }}>
                All Users
              </a>
            </li>
            <li>
              <a href="/login">Login</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="welcome-section">
            <h1>Welcome to EduConnect</h1>
            <p>A Modern Student-Faculty Interaction Platform</p>
          </div>

          {/* Quick Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <h3>Your Progress</h3>
              <p>View your academic performance and progress tracking</p>
              <a href="/progress" className="stat-link">
                View Progress →
              </a>
            </div>

            <div className="stat-card">
              <div className="stat-icon">💬</div>
              <h3>Chat with Faculty</h3>
              <p>Real-time communication with your instructors</p>
              <a href="/chat" className="stat-link">
                Start Chat →
              </a>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <h3>Meetings</h3>
              <p>Schedule and manage your meetings</p>
              <a href="/meetings" className="stat-link">
                View Meetings →
              </a>
            </div>

            <div className="stat-card">
              <div className="stat-icon">👤</div>
              <h3>Your Profile</h3>
              <p>Manage your profile and personal information</p>
              <a href="/profile" className="stat-link">
                Edit Profile →
              </a>
            </div>
          </div>

          {/* Recent Activity */}
          <section className="recent-activity">
            <h2>Recent Activity</h2>

            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-icon">📝</span>
                <div className="activity-details">
                  <p><strong>New Assignment Posted</strong></p>
                  <small>Data Structures - Due in 3 days</small>
                </div>
                <span className="activity-time">2 hours ago</span>
              </div>

              <div className="activity-item">
                <span className="activity-icon">💬</span>
                <div className="activity-details">
                  <p><strong>Message from Dr. Smith</strong></p>
                  <small>Regarding your assignment submission</small>
                </div>
                <span className="activity-time">4 hours ago</span>
              </div>

              <div className="activity-item">
                <span className="activity-icon">✅</span>
                <div className="activity-details">
                  <p><strong>Grade Posted</strong></p>
                  <small>Web Development - Midterm Exam</small>
                </div>
                <span className="activity-time">1 day ago</span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
