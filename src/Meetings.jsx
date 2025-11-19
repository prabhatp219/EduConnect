import { useState } from "react";
import "./style.css";

export default function Meetings() {
  const [activeTab, setActiveTab] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);

  const [meetings, setMeetings] = useState([]);

  // Form fields
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [mode, setMode] = useState("online");
  const [location, setLocation] = useState("");
  const [attendee, setAttendee] = useState("");

  function handleAddMeeting(e) {
    e.preventDefault();

    const newMeeting = {
      title,
      date,
      time,
      mode,
      location,
      attendee,
    };

    setMeetings([...meetings, newMeeting]);
    closeModal();

    // Clear fields
    setTitle("");
    setDate("");
    setTime("");
    setMode("online");
    setLocation("");
    setAttendee("");
  }

  function openModal() {
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
  }

  const filteredMeetings = meetings.filter((m) => {
    if (activeTab === "all") return true;

    const meetingDate = new Date(m.date);
    const today = new Date();

    if (activeTab === "upcoming") return meetingDate >= today;
    if (activeTab === "past") return meetingDate < today;

    return true;
  });

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">👥</span>
            <span className="logo-text">EduConnect</span>
          </div>

          <div className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/profile">Profile</a></li>
            <li><a href="/chat">Chat</a></li>
            <li><a href="/progress">Progress</a></li>
            <li><a className="active">Meetings</a></li>
            <li><a className="logout-btn">Logout</a></li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">

          {/* Header */}
          <div className="meetings-header">
            <h1 className="page-title">Scheduled Meetings</h1>
            <button className="btn btn-primary" onClick={openModal}>
              + Add New Meeting
            </button>
          </div>

          {/* Tabs */}
          <div className="meetings-tabs">
            <button
              className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All Meetings
            </button>

            <button
              className={`tab-btn ${activeTab === "upcoming" ? "active" : ""}`}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming
            </button>

            <button
              className={`tab-btn ${activeTab === "past" ? "active" : ""}`}
              onClick={() => setActiveTab("past")}
            >
              Past
            </button>
          </div>

          {/* Meetings Grid */}
          <div className="meetings-grid">
            {filteredMeetings.length === 0 ? (
              <p>No meetings found.</p>
            ) : (
              filteredMeetings.map((m, i) => (
                <div key={i} className="meeting-card">
                  <h3>{m.title}</h3>
                  <p><strong>Date:</strong> {m.date}</p>
                  <p><strong>Time:</strong> {m.time}</p>
                  <p><strong>Mode:</strong> {m.mode}</p>
                  <p><strong>Location:</strong> {m.location}</p>
                  <p><strong>Attendee:</strong> {m.attendee}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      {/* Modal */}
      {modalOpen && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New Meeting</h2>
              <button className="close-btn" onClick={closeModal}>
                &times;
              </button>
            </div>

            <form onSubmit={handleAddMeeting}>
              <div className="form-group">
                <label>Meeting Title</label>
                <input
                  type="text"
                  required
                  placeholder="Project Discussion"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Meeting Mode</label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                >
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                </select>
              </div>

              <div className="form-group">
                <label>{mode === "online" ? "Meeting Link" : "Location"}</label>
                <input
                  type="text"
                  required
                  placeholder={
                    mode === "online"
                      ? "https://zoom.us/j/..."
                      : "Room No. 204"
                  }
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Attendee</label>
                <input
                  type="text"
                  required
                  placeholder="Name of faculty/student"
                  value={attendee}
                  onChange={(e) => setAttendee(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Create Meeting
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
