import { useEffect } from 'react';
import {
  X,
  Printer,
  ExternalLink,
  Download,
  MapPin,
  Phone,
  Mail,
  Globe,
} from 'lucide-react';
import personal from '@/data/personal';

const TECHNICAL_SKILLS = [
  {
    label: 'Languages',
    value: 'JavaScript (ES6+), SQL, C, Python (Basics)',
  },
  {
    label: 'Frontend',
    value:
      'React.js, Redux Toolkit, React Router, HTML5, CSS3, Tailwind CSS, Bootstrap, Framer Motion',
  },
  {
    label: 'Backend',
    value: 'Node.js, Express.js, RESTful APIs, JWT, Socket.io',
  },
  {
    label: 'Database',
    value: 'MongoDB, MySQL, Mongoose, MongoDB Atlas',
  },
  {
    label: 'Tools & Platforms',
    value: 'VS Code, Git, GitHub, Postman, Vite, Canva, Figma',
  },
  {
    label: 'Other',
    value:
      'Bcrypt.js, Nodemailer, Multer, PDFKit, Helmet, Express Validator, Google Gemini API, PWA',
  },
];

const WORK_EXPERIENCE = [
  {
    company: 'CreArt Solutions Pvt. Ltd., Ahmedabad',
    period: 'July 2025 (2 weeks)',
    points: [
      'Learned core concepts of React.js and modern frontend development.',
      'Assisted in building responsive user interface components.',
      'Explored API integration and database connectivity concepts.',
      'Collaborated with and received mentorship from senior developers.',
    ],
  },
  {
    company: 'Excelsior Technologies, Ahmedabad',
    period: 'Jan 2026 - Present',
    points: [
      'Developing full-stack web applications using React.js, Node.js, Express.js, and MongoDB.',
      'Designing responsive user interfaces and integrating RESTful APIs.',
      'Implementing authentication, CRUD operations, and database management features.',
      'Debugging and optimizing application performance to improve user experience.',
      'Collaborating with developers using Git and GitHub in an agile development environment.',
    ],
  },
];

const RESUME_PROJECTS = [
  {
    title: 'Dwellio – Shared Living & Flatmate Management Platform',
    stack:
      'React.js (Vite), Node.js, Express.js, MongoDB, Mongoose, Socket.io, JWT, Framer Motion',
    github: 'https://github.com/harshil-3004/Dwellio',
    live: null,
    points: [
      'Developed a full-stack installable PWA (service-worker caching) for flatmate management with a React frontend, an Express REST API and Mongoose models for households, expenses, bills and chores.',
      'Engineered equal/custom expense splitting and a ledger service for net balances and debt settlements.',
      'Implemented JWT authentication with bcrypt hashing, invite-code/QR onboarding and Socket.io real-time sync.',
    ],
  },
  {
    title: 'Fyno – AI-Powered Personal Finance Platform',
    stack:
      'Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, Google Gemini API, Express Validator',
    github: 'https://github.com/harshil-3004/fyno-expense-manager',
    live: null,
    points: [
      'Built the Express REST API and Mongoose backend for authentication, transactions, streaks and AI insights.',
      'Integrated the Google Gemini API through a provider-based service with model fallback to turn natural-language entries (e.g., “Spent $15 on lunch”) into categorized transactions.',
      'Secured the API with JWT, bcrypt hashing, Helmet, CORS and Express Validator request validation.',
    ],
  },
  {
    title: 'MoviGo – Movie Ticket Booking Platform',
    stack:
      'React.js, Node.js, Express.js, MongoDB, Socket.io, JWT, Nodemailer, PDFKit',
    github: 'https://github.com/harshil-3004/MoviGo',
    live: 'https://movigolive.vercel.app',
    points: [
      'Developed a full-stack cinema booking platform with JWT authentication, role-based access control (Super Admin, Theater Manager, User) and real-time seat locking to prevent double bookings.',
      'Implemented server-generated PDF tickets with QR codes and a QR-based entry validation scanner for admins.',
      'Created an admin suite with CRUD for movies, theaters, showtimes and users, analytics dashboards, loyalty rewards, and a real-time admin chat.',
    ],
  },
];

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    window.__haLenis?.stop();
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      window.__haLenis?.start();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Harshil Antala Resume"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain border border-white/20 bg-[#0d0d0f] p-6 text-white md:p-10"
      >
        {/* Top Action Bar */}
        <div className="mb-6 flex flex-col gap-3 border-b border-white/10 pb-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              CURRICULUM VITAE // LIVE RESUME
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 text-neutral-300 hover:border-[#dc143c] hover:text-white md:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {personal.links.resumeUrl && (
              <a
                href={personal.links.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#dc143c]/60 bg-[#dc143c]/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white transition-colors hover:bg-[#dc143c]/30"
              >
                <Download className="h-3.5 w-3.5" />
                Open / Download PDF
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-200 hover:border-[#dc143c] hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="hidden h-8 w-8 items-center justify-center border border-white/20 text-neutral-300 hover:border-[#dc143c] hover:text-white md:inline-flex"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div id="printable-resume" className="space-y-6">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-start">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                {personal.name}
              </h2>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[#dc143c]">
                Full Stack Web Developer | MERN Stack
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 font-mono text-xs text-neutral-300 sm:grid-cols-2">
              <span className="inline-flex items-center gap-1.5 text-neutral-300">
                <MapPin className="h-3.5 w-3.5 text-[#dc143c]" />
                Ahmedabad
              </span>
              <a
                href={`mailto:${personal.links.email}`}
                className="inline-flex items-center gap-1.5 text-white underline decoration-[#dc143c]/70 underline-offset-2 hover:text-[#dc143c]"
              >
                <Mail className="h-3.5 w-3.5 text-[#dc143c]" />
                {personal.links.email}
              </a>
              <a
                href="tel:+918000560016"
                className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#dc143c]" />
                +91 8000560016
              </a>
              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white underline decoration-[#dc143c]/70 underline-offset-2 hover:text-[#dc143c]"
              >
                LinkedIn: Harshil Antala
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={personal.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white underline decoration-[#dc143c]/70 underline-offset-2 hover:text-[#dc143c]"
              >
                <Globe className="h-3.5 w-3.5 text-[#dc143c]" />
                harshilx.vercel.app
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white underline decoration-[#dc143c]/70 underline-offset-2 hover:text-[#dc143c]"
              >
                GitHub: harshil-3004
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="mb-2 border-b border-white/10 pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              PROFESSIONAL SUMMARY
            </h3>
            <p className="text-xs leading-relaxed text-neutral-300 md:text-sm">
              MERN Stack Developer with hands-on experience building web applications using React.js,
              Node.js, Express.js, and MongoDB. Skilled in API integration, database management,
              authentication systems, and developing responsive user interfaces. Passionate about
              creating scalable solutions and continuously learning modern web technologies.
            </p>
          </div>

          {/* Education & Certification */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-2 border-b border-white/10 pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
                EDUCATIONAL BACKGROUND
              </h3>
              <div className="space-y-3 text-xs text-neutral-300">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Bachelor of Engineering (B.E.) in Computer Science
                  </p>
                  <p className="text-neutral-400">
                    SAL Engineering &amp; Technical Institute, Ahmedabad | Oct 2022 - May 2026
                  </p>
                  <p className="font-mono text-[11px] text-neutral-200">CGPA 7.91/10</p>
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">Class 12</p>
                  <p className="text-neutral-400">
                    Dream International School, Dhoraji, Rajkot, Gujarat | Mar 2022
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-2 border-b border-white/10 pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
                CERTIFICATION
              </h3>
              <div className="space-y-2 text-xs text-neutral-300">
                <p className="font-display text-sm font-semibold text-white">
                  IBM SkillBuild Certificates:
                </p>
                <ul className="space-y-1 pl-3 text-neutral-300">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#dc143c]" />
                    <span>Getting Started with Artificial Intelligence</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#dc143c]" />
                    <span>From Learner to Builder: Become an AI Agent Architect</span>
                  </li>
                </ul>
                <p className="pt-1 text-neutral-300">
                  <strong className="text-white">Languages:</strong> Gujarati, Hindi, English
                </p>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="mb-2.5 border-b border-white/10 pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              TECHNICAL SKILLS
            </h3>
            <div className="space-y-1.5 text-xs leading-relaxed text-neutral-300">
              {TECHNICAL_SKILLS.map((skill) => (
                <div key={skill.label} className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                  <span className="font-semibold text-white sm:col-span-3">{skill.label}</span>
                  <span className="sm:col-span-9">{skill.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h3 className="mb-3 border-b border-white/10 pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              WORK EXPERIENCE
            </h3>
            <div className="space-y-4">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.company} className="border-l-2 border-[#dc143c]/60 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-white md:text-base">
                      {exp.company}
                    </h4>
                    <span className="font-mono text-[11px] text-neutral-400">{exp.period}</span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-neutral-300">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#dc143c]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="mb-3 border-b border-white/10 pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              PROJECTS
            </h3>
            <div className="space-y-4">
              {RESUME_PROJECTS.map((proj) => (
                <div key={proj.title} className="border-l-2 border-[#dc143c]/60 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-white md:text-base">
                      {proj.title}
                    </h4>
                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      {proj.live && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#dc143c] underline decoration-[#dc143c]/70 underline-offset-2 hover:text-white"
                        >
                          Live Demo
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-white underline decoration-[#dc143c]/70 underline-offset-2 hover:text-[#dc143c]"
                        >
                          GitHub
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-neutral-400">
                    <span className="text-neutral-300">Tech Stack:</span> {proj.stack}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-neutral-300">
                    {proj.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#dc143c]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
