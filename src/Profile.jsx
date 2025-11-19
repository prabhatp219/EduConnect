import { useState } from "react";
import "./style.css";

export default function Profile() {
  // Initial user data
  const [photo, setPhoto] = useState("https://via.placeholder.com/150");
  const [firstName, setFirstName] = useState("Alex");
  const [lastName, setLastName] = useState("Johnson");
  const [email, setEmail] = useState("alex.johnson@university.edu");
  const [phone, setPhone] = useState("+1 (555) 123-4567");
  const [department, setDepartment] = useState("Computer Science");
  const [idNumber] = useState("CS2024001");
  const [userType, setUserType] = useState("student");

  // role-specific
  const [roleInput, setRoleInput] = useState("Dr. Smith");

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (file) {
      const imgUrl = URL.createObjectURL(file);
      setPhoto(imgUrl);
    }
  }

  function handleSave(e) {
    e.preventDefault();
    console.log("Saved changes:", {
      firstName,
      lastName,
      email,
      phone,
      department,
      idNumber,
      userType,
      roleInput,
    });
    alert("Profile updated successfully!");
  }

  function handleCancel() {
    window.location.reload();
  }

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
            <li><a className="active">Profile</a></li>
            <li><a href="/chat">Chat</a></li>
            <li><a href="/progress">Progress</a></li>
            <li><a href="/meetings">Meetings</a></li>
            <li><a className="logout-btn">Logout</a></li>
          </ul>
        </div>
      </nav>

      {/* Main */}
      <main className="main-content">
        <div className="container">
          <h1 className="page-title">My Profile</h1>

          <div className="profile-card">
            {/* Header */}
            <div className="profile-header">
              <div className="profile-photo-container">
                <img src={photo} alt="Profile" className="profile-photo" />

                <label htmlFor="photoUpload" className="photo-upload-btn">📷</label>
                <input
                  type="file"
                  id="photoUpload"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handlePhotoChange}
                />
              </div>

              <div className="profile-header-info">
                <h2>{firstName + " " + lastName}</h2>
                <p className="user-role">{userType === "student" ? "Student" : "Faculty"}</p>
              </div>
            </div>

            {/* FORM */}
            <form className="profile-form" onSubmit={handleSave}>
              {/* Basic Info */}
              <div className="form-section">
                <h3>Basic Information</h3>

                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              {/* Academic Info */}
              <div className="form-section">
                <h3>Academic Information</h3>

                <div className="form-group">
                  <label>Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                  >
                    <option>Computer Science</option>
                    <option>Engineering</option>
                    <option>Business</option>
                    <option>Arts</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>ID Number</label>
                  <input type="text" value={idNumber} readOnly />
                </div>

                <div className="form-group">
                  <label>User Type</label>
                  <select
                    value={userType}
                    onChange={(e) => setUserType(e.target.value)}
                  >
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                  </select>
                </div>
              </div>

              {/* Role specific */}
              <div className="form-section">
                <h3>Role Information</h3>

                <div className="form-group">
                  <label>{userType === "student" ? "Faculty Assigned" : "Subjects Taught"}</label>
                  <input
                    type="text"
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value)}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Save Changes</button>
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
