import React from "react";
import "./UserProfile.css"; // custom css
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

function UserProfile({ user }) {
  return (
    <div className="profile-container">
      {/* Header with image */}
      <div className="profile-header">
        <img src={user.image} alt={user.name} className="profile-img" />
        <div className="profile-header-text">
          <h1>{user.name}</h1>
          <h3>{user.role}</h3>
        </div>
      </div>

      {/* Bio */}
      <p className="profile-bio">{user.bio}</p>

      {/* About */}
      <section className="profile-section">
        <h2>About Me</h2>
        <p>{user.about}</p>
      </section>

      {/* Education */}
      <section className="profile-section">
        <h2>Education</h2>
        <ul>
          {user.education.map((edu, index) => (
            <li key={index}>{edu}</li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section className="profile-section">
        <h2>Skills</h2>
        <div className="skills">
          {user.skills.map((skill, index) => (
            <span key={index} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="profile-section">
        <h2>Projects</h2>
        <ul>
          {user.projects.map((proj, index) => (
            <li key={index}>{proj}</li>
          ))}
        </ul>
      </section>

      {/* Achievements */}
      <section className="profile-section">
        <h2>Achievements</h2>
        <ul>
          {user.achievements.map((ach, index) => (
            <li key={index}>{ach}</li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section className="profile-section">
        <h2>Contact</h2>
        <div className="contact-links">
          <a href={`mailto:${user.email}`}><FaEnvelope /> {user.email}</a>
          <a href={user.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
          <a href={user.github} target="_blank" rel="noreferrer">
            <FaGithub /> GitHub
          </a>
        </div>
      </section>
    </div>
  );
}

export default UserProfile;
