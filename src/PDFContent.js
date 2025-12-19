import React from "react";

/* ================= MOCK DATA ================= */
const mockProfile = {
  fullName: "Youssef Ali Mamdouh",
  jobTitle: "Frontend Developer",
  yearsExperience: "2+",
  projectsCompleted: "15+",
  email: "youssef.ali@email.com",
  phone: "+20 100 123 4567",
  location: "Cairo, Egypt",
  website: "youssef.dev",
  summary:
    "Creative and detail-oriented Frontend Developer with strong experience in React.js, UI/UX design, and modern web technologies. Passionate about building scalable, user-friendly interfaces and transforming ideas into visually engaging digital products.",
  skills: [
    { name: "React.js", level: 90 },
    { name: "JavaScript (ES6+)", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "Tailwind CSS", level: 85 },
    { name: "UI/UX Design", level: 75 },
    { name: "REST APIs", level: 80 },
  ],
  experience: [
    {
      position: "Frontend Developer",
      company: "Digital Solutions",
      startDate: "Jan 2024",
      endDate: "Present",
      description:
        "Developing responsive web applications using React.js and Tailwind CSS. Collaborating closely with designers and backend teams to build scalable UI systems.",
    },
    {
      position: "Junior Frontend Developer",
      company: "Creative Studio",
      startDate: "Jun 2023",
      endDate: "Dec 2023",
      description:
        "Built landing pages and admin dashboards, translated Figma designs into pixel-perfect components, and improved performance.",
    },
  ],
  education: [
    {
      degree: "Bachelor of Computer Science",
      institution: "Helwan University",
      year: "2023",
    },
  ],
};

/* ================= ICONS ================= */
const Icons = {
  Email: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  Location: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Globe: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  Briefcase: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  Code: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  Award: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="7"/>
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
    </svg>
  ),
};

/* ================= COMPONENT ================= */
const PDFContent = () => {
  const {
    fullName,
    jobTitle,
    yearsExperience,
    projectsCompleted,
    email,
    phone,
    location,
    website,
    summary,
    skills,
    experience,
    education,
  } = mockProfile;

  return (
    <div style={styles.page}>
      {/* LEFT COLUMN */}
      <div style={styles.sidebar}>
        <div style={styles.avatarCircle}>
          <span style={styles.avatarText}>{fullName.split(' ').map(n => n[0]).join('')}</span>
        </div>
        
        <div style={styles.name}>{fullName}</div>
        <div style={styles.role}>{jobTitle}</div>

        <div style={styles.statsContainer}>
          <div style={styles.stat}>
            <div style={styles.statNumber}>{yearsExperience}</div>
            <div style={styles.statLabel}>Years Exp</div>
          </div>
          <div style={styles.statDivider}></div>
          <div style={styles.stat}>
            <div style={styles.statNumber}>{projectsCompleted}</div>
            <div style={styles.statLabel}>Projects</div>
          </div>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.sidebarSection}>
          <div style={styles.sidebarTitle}>
            <Icons.Briefcase /> <span style={{marginLeft: '8px'}}>Contact</span>
          </div>
          <div style={styles.contactItem}>
            <Icons.Email />
            <span style={styles.contactText}>{email}</span>
          </div>
          <div style={styles.contactItem}>
            <Icons.Phone />
            <span style={styles.contactText}>{phone}</span>
          </div>
          <div style={styles.contactItem}>
            <Icons.Location />
            <span style={styles.contactText}>{location}</span>
          </div>
          <div style={styles.contactItem}>
            <Icons.Globe />
            <span style={styles.contactText}>{website}</span>
          </div>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.sidebarSection}>
          <div style={styles.sidebarTitle}>
            <Icons.Code /> <span style={{marginLeft: '8px'}}>Skills</span>
          </div>
          {skills.map((skill, index) => (
            <div style={styles.skill} key={index}>
              <div style={styles.skillHeader}>
                <span style={styles.skillName}>{skill.name}</span>
                <span style={styles.skillPercent}>{skill.level}%</span>
              </div>
              <div style={styles.skillBar}>
                <div
                  style={{
                    ...styles.skillProgress,
                    width: `${skill.level}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div style={styles.content}>
        <div style={styles.decorativePattern}></div>
        
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <Icons.Briefcase />
            <div style={styles.sectionTitle}>Profile</div>
          </div>
          <div style={styles.text}>{summary}</div>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <Icons.Briefcase />
            <div style={styles.sectionTitle}>Experience</div>
          </div>
          {experience.map((job, index) => (
            <div style={styles.card} key={index}>
              <div style={styles.timelineDot}></div>
              <div style={styles.cardTitle}>
                {job.position}
              </div>
              <div style={styles.company}>{job.company}</div>
              <div style={styles.date}>
                {job.startDate} – {job.endDate}
              </div>
              <div style={styles.text}>{job.description}</div>
            </div>
          ))}
        </div>

        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <Icons.Award />
            <div style={styles.sectionTitle}>Education</div>
          </div>
          {education.map((edu, index) => (
            <div style={styles.card} key={index}>
              <div style={styles.eduIcon}>🎓</div>
              <div style={styles.cardTitle}>{edu.degree}</div>
              <div style={styles.text}>
                {edu.institution} • {edu.year}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */
const primary = "#d4a574";
const primaryDark = "#b8935f";
const accent = "#f0c674";
const dark = "#1a1f2e";
const darkLight = "#252b3d";
const gray = "#6b7280";
const light = "#f8f9fa";
const white = "#ffffff";

const styles = {
  page: {
    display: "flex",
    width: "100%",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: light,
    position: "relative",
  },

  /* Sidebar */
  sidebar: {
    width: "35%",
    background: `linear-gradient(165deg, ${dark} 0%, ${darkLight} 100%)`,
    color: white,
    padding: "50px 35px",
    position: "relative",
    boxShadow: "4px 0 20px rgba(0,0,0,0.15)",
  },

  avatarCircle: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    background: `linear-gradient(135deg, ${primary} 0%, ${accent} 100%)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
    boxShadow: "0 8px 16px rgba(212, 165, 116, 0.3)",
    border: `3px solid ${white}`,
  },

  avatarText: {
    fontSize: "36px",
    fontWeight: "bold",
    color: dark,
  },

  name: {
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "5px",
    textAlign: "center",
    letterSpacing: "0.5px",
  },

  role: {
    color: primary,
    fontSize: "16px",
    marginBottom: "25px",
    textAlign: "center",
    fontWeight: "500",
    letterSpacing: "1px",
  },

  statsContainer: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: "12px",
    padding: "20px 10px",
    marginBottom: "20px",
    backdropFilter: "blur(10px)",
  },

  stat: {
    textAlign: "center",
    flex: 1,
  },

  statNumber: {
    fontSize: "28px",
    fontWeight: "bold",
    color: primary,
    marginBottom: "5px",
  },

  statLabel: {
    fontSize: "11px",
    textTransform: "uppercase",
    color: "#9ca3af",
    letterSpacing: "1px",
  },

  statDivider: {
    width: "1px",
    height: "40px",
    backgroundColor: "rgba(255,255,255,0.1)",
  },

  divider: {
    height: "1px",
    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
    margin: "25px 0",
  },

  sidebarSection: {
    marginBottom: "30px",
  },

  sidebarTitle: {
    fontSize: "13px",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    marginBottom: "15px",
    color: primary,
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
  },

  contactItem: {
    display: "flex",
    alignItems: "center",
    marginBottom: "12px",
    padding: "8px 0",
    transition: "all 0.2s",
  },

  contactText: {
    fontSize: "13px",
    marginLeft: "12px",
    color: "#e5e7eb",
  },

  /* Skills */
  skill: {
    marginBottom: "18px",
  },

  skillHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "6px",
  },

  skillName: {
    fontSize: "13px",
    fontWeight: "500",
  },

  skillPercent: {
    fontSize: "12px",
    color: primary,
    fontWeight: "600",
  },

  skillBar: {
    height: "8px",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "10px",
    overflow: "hidden",
    position: "relative",
  },

  skillProgress: {
    height: "100%",
    background: `linear-gradient(90deg, ${primary} 0%, ${accent} 100%)`,
    borderRadius: "10px",
    boxShadow: `0 0 10px ${primary}`,
    transition: "width 0.3s ease",
  },

  /* Content */
  content: {
    width: "65%",
    padding: "50px 45px",
    backgroundColor: light,
    position: "relative",
  },

  decorativePattern: {
    position: "absolute",
    top: "0",
    right: "0",
    width: "200px",
    height: "200px",
    background: `radial-gradient(circle, ${primary}15 1px, transparent 1px)`,
    backgroundSize: "20px 20px",
    opacity: "0.4",
    pointerEvents: "none",
  },

  section: {
    marginBottom: "40px",
    position: "relative",
  },

  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "20px",
    color: dark,
  },

  sectionTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: dark,
    position: "relative",
    paddingBottom: "8px",
  },

  text: {
    fontSize: "14px",
    lineHeight: "1.8",
    color: gray,
  },

  card: {
    backgroundColor: white,
    padding: "24px",
    borderRadius: "12px",
    marginBottom: "18px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    position: "relative",
    borderLeft: `4px solid ${primary}`,
    transition: "all 0.3s ease",
  },

  timelineDot: {
    position: "absolute",
    left: "-10px",
    top: "28px",
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    backgroundColor: primary,
    border: `3px solid ${light}`,
    boxShadow: `0 0 0 3px ${white}`,
  },

  cardTitle: {
    fontSize: "17px",
    marginBottom: "6px",
    color: dark,
    fontWeight: "700",
  },

  company: {
    color: primary,
    fontWeight: "600",
    fontSize: "14px",
    marginBottom: "8px",
    display: "block",
  },

  date: {
    fontSize: "12px",
    color: gray,
    display: "flex",
    alignItems: "center",
    marginBottom: "12px",
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },

  eduIcon: {
    position: "absolute",
    right: "20px",
    top: "20px",
    fontSize: "32px",
    opacity: "0.15",
  },
};

export default PDFContent;