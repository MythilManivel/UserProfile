import React from "react";
import UserProfile from './components/UserProfile';
import profilePic from "./img.jpg"; // your img

function App() {
  const user = {
    name: "Mythili M",
    role: "B.Tech IT Student | Full Stack Developer",
    bio: "Tech enthusiast exploring AI, web development, and data-driven projects.",
    about: "I am passionate about creating innovative applications that combine AI and software engineering. I love problem-solving, teamwork, and continuous learning.",
    email: "mythili23manivel@gmail.com",
    linkedin: "https://linkedin.com/in/mythili",
    github: "https://github.com/MythiliManivel",
    image: profilePic,
    education: [
      "B.Tech in Information Technology - Kongu Engineering College (2022–2026)",
      "Higher Secondary (92.7%)",
      "SSLC (90.5%)"
    ],
    skills: ["Python", "Java", "React", "Node.js", "AI/ML", "MySQL", "MongoDB"],
    projects: [
      "AI-Powered Hospital Management System",
      "Personal Finance Dashboard",
      "Plagiarism Detection Tool"
    ],
    achievements: [
      "Best Student Award (2023–2024)",
      "1st Prize – AI in Agriculture (CIT)",
      "Top 8 Finalist – KPR Hackathon 2025"
    ]
  };

  return <UserProfile user={user} />;
}

export default App;
