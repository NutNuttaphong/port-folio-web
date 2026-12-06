import base64
import os
import subprocess
import re
import shutil

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
PUBLIC_DIR = os.path.join(PROJECT_DIR, "public")

# 1. Load avatar and company logos from project assets
avatar_path = os.path.join(PROJECT_DIR, "src", "assets", "images", "profile-avatar.png")
with open(avatar_path, "rb") as f:
    avatar_b64 = base64.b64encode(f.read()).decode("utf-8")

gable_logo_path = os.path.join(PROJECT_DIR, "src", "assets", "images", "logo", "gable.png")
with open(gable_logo_path, "rb") as f:
    gable_b64 = base64.b64encode(f.read()).decode("utf-8")

be1_logo_path = os.path.join(PROJECT_DIR, "src", "assets", "images", "logo", "Be1-1.png")
with open(be1_logo_path, "rb") as f:
    be1_b64 = base64.b64encode(f.read()).decode("utf-8")

# 2. Strict 1-Page A4 English HTML Template (Editorial 2-Column Sidebar Layout)
# =========================================================================
# >> คุณสามารถแก้ไข Wording / ข้อความใน CV ได้โดยตรงที่ส่วน HTML ด้านล่างนี้ <<
# =========================================================================
html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Nuttaphong Samiphak - Front-End Developer Resume</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Prompt:wght@400;500&display=swap" rel="stylesheet">
<style>
  @page {{
    size: A4 portrait;
    margin: 0;
  }}
  * {{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }}
  html, body {{
    width: 210mm;
    height: 297mm;
    margin: 0;
    padding: 0;
    background: #ffffff;
    font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #2d3138;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
    overflow: hidden;
  }}

  /* Full-bleed A4 2-Column Layout */
  .cv-page {{
    width: 210mm;
    height: 297mm;
    max-height: 297mm;
    display: flex;
    flex-direction: row;
    background: #ffffff;
    overflow: hidden;
  }}

  /* ========================= */
  /* LEFT SIDEBAR              */
  /* ========================= */
  .sidebar {{
    width: 67mm;
    height: 297mm;
    flex-shrink: 0;
    background: #f7f8f9;
    display: flex;
    flex-direction: column;
  }}

  .photo-box {{
    width: 67mm;
    height: 70mm;
    overflow: hidden;
    flex-shrink: 0;
    background: #1e293b;
  }}
  .photo-box img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 15%;
    display: block;
  }}

  /* Contact List */
  .contact-block {{
    padding: 20px 16px 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 11px;
  }}
  .contact-row {{
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 9px;
    font-weight: 500;
    color: #525866;
    line-height: 1.4;
    word-break: break-word;
  }}
  .contact-row svg {{
    width: 13.5px;
    height: 13.5px;
    color: #2aa79b;
    flex-shrink: 0;
    margin-top: 0.5px;
  }}

  /* Sidebar Section Banner */
  .side-section {{
    margin-bottom: 14px;
  }}
  .side-banner {{
    width: 100%;
    background: #eef7f6;
    padding: 7.5px 20px;
    margin-bottom: 13px;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #111827;
  }}
  .side-content {{
    padding: 0 18px 8px 20px;
  }}

  /* Technical Skills (Sidebar) */
  .skill-group {{
    margin-bottom: 11px;
  }}
  .skill-group:last-child {{
    margin-bottom: 2px;
  }}
  .skill-cat {{
    font-size: 9.5px;
    font-weight: 700;
    color: #22262e;
    margin-bottom: 2.5px;
  }}
  .skill-items {{
    font-size: 8.7px;
    font-weight: 400;
    color: #5c6370;
    line-height: 1.48;
  }}

  /* Certifications (Sidebar) */
  .cert-item {{
    margin-bottom: 11px;
  }}
  .cert-item:last-child {{
    margin-bottom: 0;
  }}
  .cert-title {{
    font-size: 8.9px;
    font-weight: 600;
    color: #22262e;
    line-height: 1.42;
    margin-bottom: 2px;
  }}
  .cert-sub {{
    font-size: 8.2px;
    font-weight: 500;
    color: #2aa79b;
  }}

  /* ========================= */
  /* RIGHT MAIN COLUMN         */
  /* ========================= */
  .main {{
    flex: 1;
    height: 297mm;
    background: #ffffff;
    padding: 20px 26px 18px 26px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }}

  /* Hero Intro */
  .hero {{
    margin-bottom: 13px;
  }}
  .hero-greeting {{
    font-size: 9.8px;
    font-weight: 400;
    color: #525866;
    margin-bottom: 2px;
  }}
  .hero-name-row {{
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 3px;
  }}
  .hero-name {{
    font-size: 24px;
    font-weight: 700;
    color: #111111;
    letter-spacing: -0.3px;
    line-height: 1.12;
  }}
  .hero-name-th {{
    font-family: 'Prompt', sans-serif;
    font-size: 11px;
    font-weight: 400;
    color: #7b8390;
  }}
  .hero-role {{
    font-size: 12.5px;
    font-weight: 500;
    color: #3f4550;
    margin-bottom: 8px;
  }}
  .hero-summary {{
    font-size: 8.8px;
    font-weight: 400;
    color: #4a505c;
    line-height: 1.54;
  }}
  .hero-summary strong {{
    font-weight: 600;
    color: #1e293b;
  }}

  /* Right Section Block */
  .main-section {{
    margin-bottom: 12px;
  }}
  .main-section:last-child {{
    margin-bottom: 0;
  }}

  /* Pale-Mint Full-Width Banner with Aligned Label */
  .main-banner {{
    width: 100%;
    background: #eef7f6;
    padding: 6px 14px 6px 46px;
    margin-bottom: 9px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #111827;
  }}

  /* Entry Row with Left Badge + Right Aligned Content */
  .entry {{
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 9px;
  }}
  .entry:last-child {{
    margin-bottom: 0;
  }}

  .entry-badge {{
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 1px;
  }}
  .badge-company {{
    background: #ffffff;
    border: 1px solid #cceae7;
    padding: 4px;
    overflow: hidden;
  }}
  .badge-company img {{
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }}
  .badge-edu {{
    background: #eff4fb;
    border: 1px solid #d5e2f5;
    color: #2c5282;
    font-size: 8.5px;
    font-weight: 800;
    letter-spacing: 0.2px;
  }}
  .badge-proj {{
    width: 30px;
    height: 30px;
    margin-left: 2px;
    margin-right: 2px;
    border-radius: 7px;
    background: #f5f9f9;
    border: 1px solid #dfeeec;
    color: #2aa79b;
  }}
  .badge-proj svg {{
    width: 14px;
    height: 14px;
  }}

  .entry-body {{
    flex: 1;
    min-width: 0;
  }}
  .entry-title {{
    font-size: 11.4px;
    font-weight: 700;
    color: #111111;
    line-height: 1.24;
    margin-bottom: 2px;
  }}
  .entry-meta {{
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    margin-bottom: 2px;
  }}
  .entry-org {{
    font-size: 9.8px;
    font-weight: 500;
    color: #2d3138;
  }}
  .entry-date {{
    font-size: 8.6px;
    font-weight: 500;
    color: #6b7280;
  }}
  .entry-duration {{
    font-size: 8.4px;
    font-weight: 400;
    color: #94a3b8;
  }}
  .entry-loc {{
    font-size: 8.4px;
    font-weight: 400;
    color: #7b8390;
    margin-bottom: 4.5px;
  }}

  /* Bullet List */
  .bullet-list {{
    list-style: none;
    padding-left: 0;
  }}
  .bullet-list li {{
    position: relative;
    padding-left: 10px;
    font-size: 8.45px;
    line-height: 1.43;
    color: #3f4550;
    margin-bottom: 2.2px;
  }}
  .bullet-list li:last-child {{
    margin-bottom: 0;
  }}
  .bullet-list li::before {{
    content: '•';
    color: #2aa79b;
    font-weight: 700;
    position: absolute;
    left: 0;
    top: -0.5px;
  }}

  /* Projects */
  .proj-entry {{
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 7.5px;
  }}
  .proj-entry:last-child {{
    margin-bottom: 0;
  }}
  .proj-head {{
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 1.5px;
  }}
  .proj-name {{
    font-size: 10.2px;
    font-weight: 700;
    color: #111111;
  }}
  .proj-tag {{
    font-size: 7.4px;
    font-weight: 600;
    color: #1f8a80;
    background: #eef7f6;
    padding: 1px 5.5px;
    border-radius: 3px;
  }}
  .proj-tech {{
    font-size: 8px;
    font-weight: 500;
    color: #7b8390;
  }}
  .proj-desc {{
    font-size: 8.35px;
    line-height: 1.4;
    color: #4a505c;
  }}
</style>
</head>
<body>

<div class="cv-page">
  <!-- ========================================== -->
  <!-- LEFT SIDEBAR: Photo, Contact, Skills, Cert -->
  <!-- ========================================== -->
  <aside class="sidebar">
    <!-- Full-Bleed Portrait -->
    <div class="photo-box">
      <img src="data:image/png;base64,{avatar_b64}" alt="Nuttaphong Samiphak">
    </div>

    <!-- Contact Info -->
    <div class="contact-block">
      <div class="contact-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>Bangkok, Thailand</span>
      </div>
      <div class="contact-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>+66 61-267-9518</span>
      </div>
      <div class="contact-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        <span>nuttphong.sp@gmail.com</span>
      </div>
      <div class="contact-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
        <span>github.com/NutNuttaphong</span>
      </div>
      <div class="contact-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
        <span>port-folio-web-phi.vercel.app</span>
      </div>
    </div>

    <!-- Technical Skills -->
    <section class="side-section">
      <h2 class="side-banner">Skills</h2>
      <div class="side-content">
        <div class="skill-group">
          <div class="skill-cat">Front-End</div>
          <div class="skill-items">Angular, React, TypeScript, JavaScript (ES6+), HTML5, CSS3</div>
        </div>
        <div class="skill-group">
          <div class="skill-cat">UI &amp; Styling</div>
          <div class="skill-items">Tailwind CSS, Responsive Design, Mobile-First UI</div>
        </div>
        <div class="skill-group">
          <div class="skill-cat">Data &amp; APIs</div>
          <div class="skill-items">RESTful APIs, State Management, JWT Auth, Socket.IO</div>
        </div>
        <div class="skill-group">
          <div class="skill-cat">Backend &amp; DB</div>
          <div class="skill-items">NestJS, Node.js, Express.js, MongoDB, Mongoose, SQL</div>
        </div>
        <div class="skill-group">
          <div class="skill-cat">Tools &amp; Operations</div>
          <div class="skill-items">Git, GitHub Actions, GitLab, Bitbucket, Postman, Vercel, Railway, Log Analysis</div>
        </div>
      </div>
    </section>

    <!-- Certifications -->
    <section class="side-section" style="margin-bottom: 0;">
      <h2 class="side-banner">Certifications</h2>
      <div class="side-content">
        <div class="cert-item">
          <div class="cert-title">ReactJS for Beginners: Modern Web Architecture</div>
          <div class="cert-sub">Frontend Development</div>
        </div>
        <div class="cert-item">
          <div class="cert-title">Basic to Intermediate AI: Practical AI Skills for Learning, Working and Earning</div>
          <div class="cert-sub">AI Certification</div>
        </div>
        <div class="cert-item">
          <div class="cert-title">Fundamental Principles of Artificial Intelligence</div>
          <div class="cert-sub">AI Core Foundations</div>
        </div>
        <div class="cert-item">
          <div class="cert-title">Data and Database Fundamentals for AI Systems</div>
          <div class="cert-sub">Data &amp; Systems</div>
        </div>
      </div>
    </section>
  </aside>

  <!-- ========================================== -->
  <!-- RIGHT MAIN CONTENT                         -->
  <!-- ========================================== -->
  <main class="main">
    <!-- Hero Greeting, Name, Title & Intro -->
    <header class="hero">
      <p class="hero-greeting">Hi, I am</p>
      <div class="hero-name-row">
        <h1 class="hero-name">Nuttaphong Samiphak</h1>
        <span class="hero-name-th">(นัฐพงษ์ สามิภักดิ์)</span>
      </div>
      <p class="hero-role">Front-End Developer</p>
      <p class="hero-summary">
        Results-oriented Front-End Developer with 3+ years of experience engineering responsive, high-performance web applications using <strong>Angular</strong> and <strong>TypeScript</strong> for public sector agencies and enterprise clients. Proven expertise in RESTful API integration, scalable component architecture, and systematic state management. Collaborative professional adept in Agile/Scrum environments working closely with UI/UX designers, QA, and backend engineers.
      </p>
    </header>

    <!-- EXPERIENCE -->
    <section class="main-section">
      <h2 class="main-banner">Experience</h2>
      <div class="entry">
        <div class="entry-badge badge-company">
          <img src="data:image/png;base64,{gable_b64}" alt="G-Able">
        </div>
        <div class="entry-body">
          <h3 class="entry-title">Data Operations</h3>
          <div class="entry-meta">
            <span class="entry-org">G-Able</span>
            <span class="entry-date">2026 - Present</span>
            <span class="entry-duration">3 months</span>
          </div>
          <p class="entry-loc">Bangkok, Thailand</p>
          <ul class="bullet-list">
            <li>Monitored daily data operations and batch jobs, analyzing system error logs to identify root causes and ensure data pipeline stability.</li>
            <li>Coordinated with cross-functional teams (Developers, QA, and Support) to escalate, track, and resolve production incidents within SLA.</li>
            <li>Documented recurring log errors and troubleshooting procedures to streamline operational handovers.</li>
          </ul>
        </div>
      </div>

      <div class="entry">
        <div class="entry-badge badge-company">
          <img src="data:image/png;base64,{be1_b64}" alt="Be1 Digital">
        </div>
        <div class="entry-body">
          <h3 class="entry-title">Front-End Developer</h3>
          <div class="entry-meta">
            <span class="entry-org">Be1 Digital Company Limited</span>
            <span class="entry-date">2023 - 2026</span>
            <span class="entry-duration">3 years</span>
          </div>
          <p class="entry-loc">Bangkok, Thailand</p>
          <ul class="bullet-list">
            <li>Developed enterprise-grade web applications for government agencies and private-sector clients using Angular and TypeScript, supporting a large number of concurrent users.</li>
            <li>Designed and built responsive, mobile-first pages with Tailwind CSS, combined with lazy loading to improve performance and load speed.</li>
            <li>Integrated RESTful APIs, structured reusable modular UI components, and managed application state systematically.</li>
            <li>Worked with Business Analysts (BA) and the Back-end team to turn complex business logic into easy-to-use screens and workflows.</li>
            <li>Collaborated with UX/UI designers and QA in an Agile/Scrum process, delivering work on time every sprint.</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- EDUCATION -->
    <section class="main-section">
      <h2 class="main-banner">Education</h2>
      <div class="entry">
        <div class="entry-badge badge-edu">MFU</div>
        <div class="entry-body">
          <h3 class="entry-title">Bachelor of Engineering (B.Eng.) in Computer Engineering</h3>
          <div class="entry-meta">
            <span class="entry-org">Mae Fah Luang University</span>
            <span class="entry-date">2018 - 2023</span>
          </div>
          <p class="entry-loc">Chiang Rai, Thailand</p>
          <ul class="bullet-list">
            <li>School of Information Technology — Computer Engineering Curriculum</li>
            <li>Core Foundations: Computer Architecture, Algorithms, Distributed Networks, Database Systems, OOP</li>
            <li>Senior Capstone: Applied Machine Learning and IoT Integrated Projects</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- KEY PROJECTS -->
    <section class="main-section">
      <h2 class="main-banner">Key Projects</h2>

      <div class="proj-entry">
        <div class="entry-badge badge-proj">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
        </div>
        <div class="entry-body">
          <div class="proj-head">
            <span class="proj-name">FMS System</span>
            <span class="proj-tag">Web App</span>
            <span class="proj-tech">Angular • TypeScript • REST API • SQL</span>
          </div>
          <p class="proj-desc">Factory inventory management system encompassing procurement, sales workflows, and warehouse stock requisition.</p>
        </div>
      </div>

      <div class="proj-entry">
        <div class="entry-badge badge-proj">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
        </div>
        <div class="entry-body">
          <div class="proj-head">
            <span class="proj-name">Portfolio and CMS</span>
            <span class="proj-tag">Full-stack</span>
            <span class="proj-tech">React • NestJS • MongoDB • Tailwind CSS</span>
          </div>
          <p class="proj-desc">Personal portfolio with an administrative CMS dashboard for dynamic content and media asset management; deployed on Vercel and Railway.</p>
        </div>
      </div>

      <div class="proj-entry">
        <div class="entry-badge badge-proj">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
        </div>
        <div class="entry-body">
          <div class="proj-head">
            <span class="proj-name">First Shop Online</span>
            <span class="proj-tag">Web App</span>
            <span class="proj-tech">React • Node.js • Socket.IO • Tailwind CSS</span>
          </div>
          <p class="proj-desc">E-commerce storefront featuring real-time admin live chat powered by Socket.IO and end-to-end order delivery tracking.</p>
        </div>
      </div>

      <div class="proj-entry">
        <div class="entry-badge badge-proj">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
        </div>
        <div class="entry-body">
          <div class="proj-head">
            <span class="proj-name">Trade System</span>
            <span class="proj-tag">FinTech</span>
            <span class="proj-tech">React • Chart.js • Trading API • WebSocket</span>
          </div>
          <p class="proj-desc">Stock trading dashboard featuring dynamic financial charts, portfolio analytics, and real-time market data streaming.</p>
        </div>
      </div>

      <div class="proj-entry">
        <div class="entry-badge badge-proj">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
        </div>
        <div class="entry-body">
          <div class="proj-head">
            <span class="proj-name">AutoTransSub</span>
            <span class="proj-tag">AI &amp; Media</span>
            <span class="proj-tech">Python • Whisper AI • FastAPI • Local LLM</span>
          </div>
          <p class="proj-desc">Automated subtitle generation tool powered by local OpenAI Whisper AI models, ensuring fast and private offline speech transcription.</p>
        </div>
      </div>
    </section>
  </main>
</div>

</body>
</html>
"""

# Save HTML template for rendering
temp_html = os.path.join(SCRIPT_DIR, "cv_template.html")
with open(temp_html, "w", encoding="utf-8") as f:
    f.write(html_content)
print(f"[1/4] Saved HTML template to: {temp_html}")

# Path to Chrome
chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
if not os.path.exists(chrome_path):
    chrome_path = "chrome"

# Render PDF (Strict 1-page A4)
pdf_dest_1 = os.path.join(PUBLIC_DIR, "Nuttaphong_Samiphak_CV.pdf")
pdf_dest_2 = os.path.join(PUBLIC_DIR, "Nuttaphong_Samipak_CV.pdf")

cmd_pdf = [
    chrome_path,
    "--headless=new",
    "--disable-gpu",
    "--virtual-time-budget=3000",
    f"--print-to-pdf={pdf_dest_1}",
    "--no-pdf-header-footer",
    temp_html,
]
subprocess.run(cmd_pdf, check=True)
print(f"[2/4] Generated PDF in public/: {pdf_dest_1} ({os.path.getsize(pdf_dest_1)} bytes)")

try:
    if os.path.abspath(pdf_dest_1) != os.path.abspath(pdf_dest_2):
        shutil.copy2(pdf_dest_1, pdf_dest_2)
except Exception as e:
    print(f"Notice: secondary copy skipped ({e})")

# Check Page Count
with open(pdf_dest_1, "rb") as f:
    data = f.read()
pages = len(re.findall(rb'/Type\s*/Page[^s]', data))
print(f"[3/4] Verified PDF Page Count: {pages} page(s)")

# High-DPI A4 Screenshot for visual preview card (exact 210mm x 297mm @ 96dpi = 794x1123, 2x scale = 1588x2246)
card_dest = os.path.join(PUBLIC_DIR, "cv-preview.png")
cmd_shot = [
    chrome_path,
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--virtual-time-budget=3000",
    "--force-device-scale-factor=2",
    "--window-size=794,1123",
    f"--screenshot={card_dest}",
    temp_html,
]
subprocess.run(cmd_shot, check=True)
print(f"[4/4] Updated public/cv-preview.png ({os.path.getsize(card_dest)} bytes)")

print("\n=== Generation Complete! Both PDF and preview image are updated in public/ ===")
