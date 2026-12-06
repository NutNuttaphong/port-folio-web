import { useState, useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Briefcase,
  Globe,
  ExternalLink,
  Loader2,
  FileText,
  MessageSquare,
  Clock,
} from "lucide-react";

import StarField from "./start-field";
import HomeService from "../../services/project.service";
import { getUser } from "../../services/user.service";
import avatarImg from "../../images/profile-avatar.png";
import gableImg from "../../images/logo/gable.png";
import be1Img from "../../images/logo/Be1-1.png";
import { getImageUrl } from "../../../utils/imageUrl";

import SkillsSection from "./home-sections/SkillsSection";
import CertificatesSection from "./home-sections/CertificatesSection";
import ContactSection from "./home-sections/ContactSection";
import AddDialog from "../../share/dialog";

const baseSlides = [
  {
    id: 1,
    tag: "Web App",
    title: "FMS System",
    description:
      "Factory inventory system covering purchasing, sales and warehouse stock withdrawal.",
    techText: "Angular • TypeScript • REST API • SQL",
    screenshotPlaceholder: "[ADD SCREENSHOT of fms-and-glwb]",
    urlProject: "",
    githubFrontend: "https://github.com/NutNuttaphong",
  },
  {
    id: 2,
    tag: "Full-stack",
    title: "Portfolio and CMS",
    description:
      "Portfolio website with an admin dashboard for managing content and uploading images. Deployed on Vercel and Railway.",
    techText: "React • NodeJS • MongoDB • Tailwind CSS",
    screenshotPlaceholder: "[ADD SCREENSHOT of the portfolio]",
    urlProject: "https://port-folio-web-phi.vercel.app",
    githubFrontend: "https://github.com/NutNuttaphong/port-folio-web",
    githubBackend: "https://github.com/NutNuttaphong/port-folio-api",
  },
  {
    id: 3,
    tag: "Web App",
    title: "First Shop Online",
    description:
      "Online shop with live chat to an administrator and delivery status tracking.",
    techText: "React • NodeJS • Socket.IO • Tailwind CSS",
    screenshotPlaceholder: "[ADD SCREENSHOT of first shop]",
    urlProject: "https://shop-ft.vercel.app/login",
    githubFrontend: "https://github.com/NutNuttaphong",
  },
  {
    id: 4,
    tag: "FinTech",
    title: "Trade System",
    description:
      "Stock trading and investment management system with real-time price monitoring and charting.",
    techText: "React • Chart.js • Trading API • WebSocket",
    screenshotPlaceholder: "[ADD SCREENSHOT of trade system]",
    urlProject: "",
    githubFrontend: "https://github.com/NutNuttaphong",
  },
  {
    id: 5,
    tag: "AI & Media",
    title: "AutoTransSub",
    description:
      "Auto-generated video subtitles using a local AI speech recognition model with offline privacy.",
    techText: "Python • Whisper AI • FastAPI • Local LLM",
    screenshotPlaceholder: "[ADD SCREENSHOT of autotranssub]",
    urlProject: "",
    githubFrontend: "https://github.com/NutNuttaphong",
  },
];

const workExperiences = [
  {
    badge: gableImg,
    role: "Data Opaeration",
    org: "G-Able",
    period: "2026 - Currently",
    duration: "3 mount",
    location: "Bangkok, Thailand",
    skills: ["comunucation", "Read log error"],
    highlights: [
      "Developed enterprise-grade web applications for government agencies and private-sector clients using Angular and TypeScript, supporting a large number of concurrent users.",
      "Designed and built responsive, mobile-first pages with Tailwind CSS, combined with lazy loading to improve performance and load speed.",
      "Integrated RESTful APIs, structured reusable modular UI components, and managed application state systematically.",
      "Worked with Business Analysts (BA) and the Back-end team to turn complex business logic into easy-to-use screens and workflows.",
      "Collaborated with UX/UI designers and QA in an Agile/Scrum process, delivering work on time every sprint.",
    ],
  },
   {
    badge: be1Img,
    role: "Front-End Developer",
    org: "Be1 Digital Company Limited",
    period: "2023 - 2026",
    duration: "3 years",
    location: "Bangkok, Thailand",
    skills: ["Angular", "TypeScript", "Tailwind CSS", "REST API"],
    highlights: [
      "Developed enterprise-grade web applications for government agencies and private-sector clients using Angular and TypeScript, supporting a large number of concurrent users.",
      "Designed and built responsive, mobile-first pages with Tailwind CSS, combined with lazy loading to improve performance and load speed.",
      "Integrated RESTful APIs, structured reusable modular UI components, and managed application state systematically.",
      "Worked with Business Analysts (BA) and the Back-end team to turn complex business logic into easy-to-use screens and workflows.",
      "Collaborated with UX/UI designers and QA in an Agile/Scrum process, delivering work on time every sprint.",
    ],
  },
];

const educations = [
  {
    badge: "MFU",
    degree: "Bachelor of Engineering (B.Eng.) in Computer Engineering",
    org: "Mae Fah Luang University",
    period: "2018 - 2023",
    location: "Chiang Rai, Thailand",
    highlights: [
      "School of Information Technology — Computer Engineering Curriculum.",
      "Core Foundations: Computer Architecture, Algorithms, Distributed Networks, Database Systems, and Object-Oriented Programming (OOP).",
      "Senior Capstone: Applied Machine Learning and IoT integration projects.",
    ],
  },
];

export default function Home() {
  const outletCtx = useOutletContext();
  const isDark = outletCtx?.isDark ?? true;

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [slides, setSlides] = useState(baseSlides);
  const [isLoading, setIsLoading] = useState(false);
  const [adminAvatar, setAdminAvatar] = useState(avatarImg);

  useEffect(() => {
    const fetchAdminAvatar = async () => {
      try {
        const users = await getUser();
        if (Array.isArray(users) && users.length > 0) {
          const adminUser =
            users.find(
              (u) =>
                u.imageUrl &&
                (u.role?.toLowerCase().includes("admin") ||
                  u.username?.toLowerCase().includes("admin")),
            ) ||
            users.find((u) => u.imageUrl) ||
            users[0];

          if (adminUser?.imageUrl) {
            setAdminAvatar(getImageUrl(adminUser.imageUrl));
          }
        }
      } catch (err) {
        console.warn("Could not load user admin avatar, using fallback:", err);
      }
    };

    fetchAdminAvatar();
  }, []);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const response = await HomeService.getProjects();
        if (Array.isArray(response) && response.length > 0) {
          const mapped = response.map((item, idx) => ({
            ...item,
            id: item._id || item.id || idx + 1,
            tag:
              item.tag ||
              (item.category === "Full-stack" ? "Full-stack" : "Web App"),
            title: item.title || "Project",
            description: item.description || "",
            techText:
              item.subtitle ||
              (item.techPills
                ? item.techPills
                    .map((p) => (typeof p === "string" ? p : p.name))
                    .join(" • ")
                : "React • TypeScript"),
            screenshotPlaceholder:
              item.screenshotPlaceholder ||
              `[ADD SCREENSHOT of ${item.title}]`,
          }));
          setSlides(mapped);
        } else {
          setSlides(baseSlides);
        }
      } catch (error) {
        console.error("Failed to fetch slides, using base data:", error);
        setSlides(baseSlides);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSlides();
  }, []);

  const handleCardClick = (item) => {
    if (item.urlProject) {
      window.open(item.urlProject, "_blank", "noopener,noreferrer");
    } else {
      setIsDialogOpen(true);
    }
  };

  const handleOpenChat = () => {
    window.dispatchEvent(
      new CustomEvent("open-chat-widget", { detail: { viewMode: "form" } }),
    );
  };

  if (isLoading) {
    return (
      <div className="relative flex min-h-[calc(100vh-73px)] items-center justify-center bg-[#080d1a] text-white">
        <Loader2 className="animate-spin text-teal-400" size={48} />
      </div>
    );
  }

  return (
    <div
      className={`font-editorial relative min-h-[calc(100vh-73px)] w-full flex flex-col items-center overflow-x-hidden transition-colors duration-500 ${
        isDark
          ? "bg-[#080d1a] text-white"
          : "bg-gradient-to-b from-[#f8fafc] via-[#eef4ff] to-[#f1f5f9] text-slate-900"
      }`}
    >
      {/* Background StarField & Subtle Ambient Glows */}
      {isDark ? (
        <>
          <StarField count={220} />
          <div className="pointer-events-none fixed -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-teal-500/5 blur-[160px]" />
          <div className="pointer-events-none fixed top-1/3 left-1/4 h-[450px] w-[450px] rounded-full bg-blue-600/5 blur-[170px]" />
        </>
      ) : (
        <div className="pointer-events-none fixed -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-teal-300/20 blur-[140px]" />
      )}

      {/* ================================================================= */}
      {/* 1. TOP EDITORIAL 2-COLUMN PROFILE (MATCHING REFERENCE IMAGE)      */}
      {/* ================================================================= */}
      <div className="relative z-10 w-full mx-auto px-12 pt-6 sm:pt-8 pb-4">
        <div
          className={`grid grid-cols-1 lg:grid-cols-[320px_1fr] xl:grid-cols-[350px_1fr] overflow-hidden rounded-2xl border transition-colors duration-500 ${
            isDark
              ? "border-white/10 bg-[#0b1120]/95 shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
              : "border-slate-200/90 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.07)]"
          }`}
        >
          {/* LEFT SIDEBAR: Portrait Photo, Contact Info, Core Stack, Focus */}
          <aside
            className={`flex flex-col border-b lg:border-b-0 lg:border-r text-left transition-colors duration-500 ${
              isDark
                ? "bg-[#0f172a]/95 border-white/10"
                : "bg-[#f7f8f9] border-slate-200/70"
            }`}
          >
            {/* Full-Bleed Square Portrait Photo */}
            <div className="relative w-full aspect-square max-h-[360px] lg:max-h-none overflow-hidden bg-slate-900 shrink-0">
              <img
                src={adminAvatar}
                alt="Nuttaphong Samiphak "
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = avatarImg;
                }}
                className="h-full w-full object-cover "
              />
            </div>

            <div>
              <header id="overview" className="scroll-mt-24 lg:hidden px-7 py-6 space-y-3.5 ">
                          <p className="text-sm font-normal text-slate-500 dark:text-slate-400 mb-1">
                            Hi, I am
                          </p>

                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1.5">
                            <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-bold tracking-tight text-slate-950 dark:text-white leading-tight m-0">
                              Nuttaphong Samiphak
                            </h1>
                            <span className="font-thai text-sm sm:text-base font-normal text-slate-400 dark:text-slate-500">
                              (นัฐพงษ์ สามิภักดิ์)
                            </span>
                          </div>

                          <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-teal-400 mb-4">
                            Front-End Developer
                          </p>

                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mb-5">
                            Results-oriented Front-End Developer with 3+ years of experience
                            engineering responsive, high-performance web applications using{" "}
                            <strong className="font-semibold text-slate-900 dark:text-white">
                              Angular
                            </strong>{" "}
                            and{" "}
                            <strong className="font-semibold text-slate-900 dark:text-white">
                              TypeScript
                            </strong>{" "}
                            for public sector agencies and enterprise clients. Proven
                            expertise in RESTful API integration, scalable component
                            architecture, and systematic state management.
                          </p>

                          <div className="flex flex-wrap items-center gap-3">
                            <Link
                              to="/cv-preview"
                              className="inline-flex items-center gap-2 rounded-lg bg-[#2aa79b] hover:bg-[#239186] dark:bg-teal-400 dark:hover:bg-teal-300 px-4 py-2 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition shadow-sm active:scale-95"
                            >
                              <FileText size={15} />
                              <span>Preview &amp; Download CV</span>
                            </Link>

                            <button
                              type="button"
                              onClick={handleOpenChat}
                              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition active:scale-95 cursor-pointer ${
                                isDark
                                  ? "border-white/15 bg-white/5 hover:bg-white/10 text-slate-200"
                                  : "border-slate-300 bg-white hover:bg-slate-50 text-slate-700"
                              }`}
                            >
                              <MessageSquare
                                size={15}
                                className="text-[#2aa79b] dark:text-teal-400"
                              />
                              <span>Leave a Message</span>
                            </button>
                          </div>
              </header>
            </div>

            {/* Personal / Contact Info List */}
            <div className="px-7 py-6 space-y-3.5 ">
              <div className="flex items-start gap-3.5 text-sm">
                <MapPin
                  size={16}
                  className="text-[#2aa79b] dark:text-teal-400 shrink-0 mt-0.5"
                />
                <span className="text-slate-600 dark:text-slate-300 font-medium">
                  Bangkok, Thailand
                </span>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Phone
                  size={16}
                  className="text-[#2aa79b] dark:text-teal-400 shrink-0 mt-0.5"
                />
                <a
                  href="tel:+66612679518"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#2aa79b] dark:hover:text-teal-400 font-medium transition"
                >
                  +66 61-267-9518
                </a>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Mail
                  size={16}
                  className="text-[#2aa79b] dark:text-teal-400 shrink-0 mt-0.5"
                />
                <a
                  href="mailto:nuttphong.sp@gmail.com"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#2aa79b] dark:hover:text-teal-400 font-medium transition break-all"
                >
                  nuttphong.sp@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Globe
                  size={16}
                  className="text-[#2aa79b] dark:text-teal-400 shrink-0 mt-0.5"
                />
                <a
                  href="https://github.com/NutNuttaphong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#2aa79b] dark:hover:text-teal-400 font-medium transition break-all"
                >
                  github.com/NutNuttaphong
                </a>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Briefcase
                  size={16}
                  className="text-[#2aa79b] dark:text-teal-400 shrink-0 mt-0.5"
                />
                <span className="text-slate-600 dark:text-slate-300 font-medium">
                  Remote / Hybrid / On-site
                </span>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Clock
                  size={16}
                  className="text-[#2aa79b] dark:text-teal-400 shrink-0 mt-0.5"
                />
                <span className="text-slate-600 dark:text-slate-300 font-medium">
                  3+ Years Experience
                </span>
              </div>
            </div>

            {/* SIDEBAR SECTION: MAIN STACK */}
            <div className="pb-5">
              <h2
                className={`w-full px-7 py-2.5 mb-4 text-xs font-bold uppercase tracking-[0.22em] ${
                  isDark
                    ? "bg-teal-500/12 text-teal-200"
                    : "bg-[#eef7f6] text-slate-900"
                }`}
              >
                Main Stack
              </h2>
              <div className="px-7 space-y-3 text-sm">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Front-End
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Angular • React • TypeScript • Tailwind CSS
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Back-End &amp; Data
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    NestJS • Node.js • REST API • MongoDB • SQL
                  </p>
                </div>
              </div>
            </div>

            {/* SIDEBAR SECTION: WORK STYLE & HIGHLIGHTS */}
            <div className="pb-7">
              <h2
                className={`w-full px-7 py-2.5 mb-4 text-xs font-bold uppercase tracking-[0.22em] ${
                  isDark
                    ? "bg-teal-500/12 text-teal-200"
                    : "bg-[#eef7f6] text-slate-900"
                }`}
              >
                Highlights
              </h2>
              <ul className="px-7 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <li>Enterprise &amp; Government Web Apps</li>
                <li>Responsive &amp; Mobile-First UI</li>
                <li>Reusable Component Architecture</li>
                <li>RESTful API &amp; State Management</li>
                <li>Agile / Scrum Collaboration</li>
              </ul>
            </div>
          </aside>

          {/* RIGHT MAIN COLUMN: Hero Intro + Experience + Education */}
          <main className="flex flex-col px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-10 text-left hidden lg:block">
            {/* HERO INTRO */}
            <header id="overview" className="mb-9 scroll-mt-24 ">
              <p className="text-sm font-normal text-slate-500 dark:text-slate-400 mb-1">
                Hi, I am
              </p>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1.5">
                <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-bold tracking-tight text-slate-950 dark:text-white leading-tight m-0">
                  Nuttaphong Samiphak
                </h1>
                <span className="font-thai text-sm sm:text-base font-normal text-slate-400 dark:text-slate-500">
                  (นัฐพงษ์ สามิภักดิ์)
                </span>
              </div>

              <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-teal-400 mb-4">
                Front-End Developer
              </p>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mb-5">
                Results-oriented Front-End Developer with 3+ years of experience
                engineering responsive, high-performance web applications using{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Angular
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  TypeScript
                </strong>{" "}
                for public sector agencies and enterprise clients. Proven
                expertise in RESTful API integration, scalable component
                architecture, and systematic state management.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/cv-preview"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2aa79b] hover:bg-[#239186] dark:bg-teal-400 dark:hover:bg-teal-300 px-4 py-2 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition shadow-sm active:scale-95"
                >
                  <FileText size={15} />
                  <span>Preview &amp; Download CV</span>
                </Link>

                <button
                  type="button"
                  onClick={handleOpenChat}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition active:scale-95 cursor-pointer ${
                    isDark
                      ? "border-white/15 bg-white/5 hover:bg-white/10 text-slate-200"
                      : "border-slate-300 bg-white hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <MessageSquare
                    size={15}
                    className="text-[#2aa79b] dark:text-teal-400"
                  />
                  <span>Leave a Message</span>
                </button>
              </div>
            </header>

            {/* EXPERIENCE */}
            <section id="experience" className="mb-9 scroll-mt-24">
              <h2
                className={`w-full py-2.5 px-2 pl-6 mb-5 text-xs font-bold uppercase tracking-[0.24em] ${
                  isDark
                    ? "bg-teal-500/12 text-teal-200"
                    : "bg-[#eef7f6] text-slate-900"
                }`}
              >
                Experience
              </h2>

              <div className="space-y-6">
                {workExperiences.map((exp) => (
                  <div
                    key={exp.org}
                    className="flex flex-col sm:flex-row items-start gap-4"
                  >
                    <div
                      className={`w-11 h-11 rounded-full shrink-0 flex items-center justify-center font-extrabold text-xs tracking-tight border ${
                        isDark
                          ? "bg-[#edf7f6] border-[#cceae7] text-teal-300"
                          : "bg-[#edf7f6] border-[#cceae7] text-[#1f8a80]"
                      }`}
                    >
                      <img src={exp.badge} alt="" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white leading-snug">
                        {exp.role}
                      </h3>

                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mt-0.5">
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                          {exp.org}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {exp.period}
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">
                          {exp.duration}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-3">
                        {exp.location}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`text-[11px] font-medium px-2.5 py-0.5 rounded-md border ${
                              isDark
                                ? "bg-teal-500/10 border-teal-500/25 text-teal-300"
                                : "bg-[#f2faf9] border-[#d3eeeb] text-[#1f8a80]"
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <ul className="space-y-2 text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        {exp.highlights.map((text, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="text-[#2aa79b] dark:text-teal-400 font-bold mt-0.5 shrink-0">
                              •
                            </span>
                            <span>{text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* EDUCATION */}
            <section>
              <h2
                className={`w-full py-2.5 px-4 sm:pl-[60px] mb-5 text-xs font-bold uppercase tracking-[0.24em] ${
                  isDark
                    ? "bg-teal-500/12 text-teal-200"
                    : "bg-[#eef7f6] text-slate-900"
                }`}
              >
                Education
              </h2>

              <div className="space-y-6">
                {educations.map((edu) => (
                  <div
                    key={edu.org}
                    className="flex flex-col sm:flex-row items-start gap-4"
                  >
                    <div
                      className={`w-11 h-11 rounded-full shrink-0 flex items-center justify-center font-extrabold text-[11px] tracking-wide border ${
                        isDark
                          ? "bg-sky-500/15 border-sky-400/30 text-sky-300"
                          : "bg-[#eff4fb] border-[#d5e2f5] text-[#2c5282]"
                      }`}
                    >
                      {edu.badge}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white leading-snug">
                        {edu.degree}
                      </h3>

                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mt-0.5">
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                          {edu.org}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {edu.period}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-3">
                        {edu.location}
                      </p>

                      <ul className="space-y-1.5 text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        {edu.highlights.map((text, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="text-[#2aa79b] dark:text-teal-400 font-bold mt-0.5 shrink-0">
                              •
                            </span>
                            <span>{text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. SKILLS SECTION (SEPARATE STANDALONE SECTION)                   */}
      {/* ================================================================= */}
      <SkillsSection />

      {/* ================================================================= */}
      {/* 3. KEY PROJECTS SECTION (SEPARATE STANDALONE SECTION)             */}
      {/* ================================================================= */}
      <section
        id="projects"
        className="relative z-0 w-full mx-auto px-12 py-10 scroll-mt-20"
      >
        <div className="w-full flex justify-start">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-8 text-left">
            Key Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mx-auto">
          {slides.map((item, index) => (
            <div key={item.id || index} className="flex">
              <div
                onClick={() => handleCardClick(item)}
                className="group flex-1 w-full rounded-2xl h-full border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#0c1326]/90 backdrop-blur-md shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-500/5 cursor-pointer flex flex-col justify-between text-left"
              >
                  <div className="relative h-48 w-full rounded-t-xl overflow-hidden bg-slate-900/90 border border-slate-200/80 dark:border-white/5 flex items-center justify-center text-center shrink-0">
                    {item.imageUrl ? (
                      <img
                        src={getImageUrl(item.imageUrl)}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2">
                        <span className="text-xs font-mono text-amber-500 dark:text-amber-400/90 font-medium">
                          {item.screenshotPlaceholder ||
                            `[ADD SCREENSHOT of ${item.title}]`}
                        </span>
                      </div>
                    )}
                  </div>
                <div className="flex-1 flex flex-col px-5">
                  {/* Top Screenshot Area / Graphic */}
                

                  {/* Dashed Separator Line */}
                  <div className="border-t border-dashed border-slate-200 dark:border-white/10 my-4 shrink-0" />

                  {/* Category Tag */}
                  <span className="text-[11px] font-mono font-bold text-teal-600 dark:text-teal-400 block mb-1 shrink-0">
                    {item.tag || "Web App"}
                  </span>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-wide mb-2 line-clamp-1 shrink-0">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4 flex-1 line-clamp-3">
                    {item.description}
                  </p>

                  {/* Tech Text */}
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 leading-normal mb-4 shrink-0 line-clamp-1">
                    {item.techText}
                  </p>
                </div>

                {/* Action Link at Bottom */}
                <div className="py-3 px-5 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between shrink-0 mt-auto">
                  <span className="text-xs font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1 group-hover:underline">
                    <span>
                      {item.urlProject ? "Live Demo ↗" : "1 Auto Builder's"}
                    </span>
                  </span>
                  {item.githubFrontend && (
                    <a
                      href={item.githubFrontend}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs text-slate-400 hover:text-slate-900 dark:hover:text-white transition flex items-center gap-1"
                    >
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. CERTIFICATES & CREDENTIALS SECTION (SEPARATE SECTION)          */}
      {/* ================================================================= */}
      <CertificatesSection />

      {/* ================================================================= */}
      {/* 5. GET IN TOUCH SECTION (SEPARATE SECTION)                        */}
      {/* ================================================================= */}
      <ContactSection />

      <AddDialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
    </div>
  );
}
