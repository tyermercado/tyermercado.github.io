import React, { useRef, useState } from "react";
import { FiClock, FiFileText, FiSmartphone, FiUsers } from "react-icons/fi";
import IMG1 from "../assets/Library.png";
import IMG2 from "../assets/sneakers_ecommerce.png";
import IMG3 from "../assets/Bicycle.png";
import IMG4 from "../assets/brgysanroque.png";

const data = [
  {
    id: 1,
    image: IMG4,
    title: "Barangay San Roque Web Portal",
    url: "barangaysanroque.com",
    description:
      "Laravel-based website and admin system for announcements, events, and resident document requests, with reference tracking, automated DOCX/PDF generation, and audit logs.",
    demo: "https://barangaysanroque.com",
  },
  {
    id: 5,
    icon: FiSmartphone,
    title: "San Roque BHW Connect",
    url: "Flutter · Riverpod · Drift/SQLite",
    description:
      "Offline-first Android app for barangay health workers, in English and Filipino. Keeps household and health records in an encrypted local database and syncs them with a Laravel API.",
    note: "Private project",
  },
  {
    id: 6,
    icon: FiFileText,
    title: "Historical Records OCR",
    url: "C# · .NET 8 WPF · Qwen3-VL",
    description:
      "Desktop app that reads scanned historical records with a vision-language model through Ollama or vLLM. Resumes stopped batches, retries failed pages, and exports to Excel and ALTO XML.",
    note: "Private company project",
  },
  {
    id: 7,
    icon: FiClock,
    title: "Attendance Validator",
    url: "C# · .NET 10 WPF · EF Core",
    description:
      "Windows app that compares biometric scans with time records, flags late, undertime, overtime, and missing entries, and saves the results as an Excel report.",
    note: "Private company project",
  },
  {
    id: 8,
    icon: FiUsers,
    title: "Workforce & Time Tracking System",
    url: "React · TypeScript · Tauri · .NET 8",
    description:
      "Team-built system for attendance, schedules, projects, and work logs. I contributed features to the React desktop client and the .NET API.",
    note: "Private company project · Team",
  },
  {
    id: 2,
    image: IMG2,
    title: "G-Soles",
    url: "github.com/tyermercado/sneakers-ecommerce",
    description:
      "E-commerce site offering curated resell sneakers — limited editions, collaborations, and classics.",
    github: "https://github.com/tyermercado/sneakers-eCommerce",
  },
  {
    id: 3,
    image: IMG3,
    title: "Bicycle E-Commerce",
    url: "github.com/tyermercado/bicycleecommerce",
    description:
      "Helps users browse bicycle parts and accessories. Built as a school final project.",
    github: "https://github.com/tyermercado/bicycleEcommerce",
  },
  {
    id: 4,
    image: IMG1,
    title: "Library Management System",
    url: "github.com/tyermercado/library-management-system",
    description:
      "Utilizes XML and XSLT to manage book borrowing. Tracks borrowing duration, fine details, and unique book IDs.",
    github: "https://github.com/tyermercado/Library-management-system",
  },
];

const INITIAL_COUNT = 3;

const Portfolio = () => {
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);
  const projects = showAll ? data : data.slice(0, INITIAL_COUNT);

  const toggleShowAll = () => {
    // Going back to the short list would otherwise leave the visitor further down the page.
    if (showAll) sectionRef.current?.scrollIntoView();
    setShowAll(!showAll);
  };

  return (
    <section id="portfolio" ref={sectionRef}>
      <div className="section-card">
        <div>
          <h5 className="section-label">Recent Projects</h5>
        </div>
        <div id="project-list" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {projects.map(({ id, image, icon: Icon, title, url, description, github, demo, note }) => (
            <article
              key={id}
              className="flex flex-col border border-black/[0.08] dark:border-white/[0.08] rounded-xl overflow-hidden bg-gray-50 dark:bg-zinc-800 hover:border-blue-500 dark:hover:border-blue-400 hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-none transition-all duration-200"
            >
              <div className="overflow-hidden aspect-video">
                {image ? (
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-300"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-full h-full flex items-center justify-center bg-blue-500/10 dark:bg-blue-400/10 text-blue-500 dark:text-blue-400"
                  >
                    <Icon className="text-[3rem]" strokeWidth={1.25} />
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col flex-1 gap-1">
                <h3 className="text-[0.88rem] font-semibold text-gray-900 dark:text-zinc-50 leading-tight">
                  {title}
                </h3>
                <span className="text-[0.7rem] text-blue-500 dark:text-blue-400 font-mono">
                  {url}
                </span>
                <p className="text-[0.78rem] text-gray-500 dark:text-zinc-400 leading-[1.7] flex-1 mt-1">
                  {description}
                </p>
                <div className="flex gap-4 mt-2">
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[0.76rem] text-gray-400 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-zinc-50 transition-all duration-200"
                    >
                      GitHub →
                    </a>
                  )}
                  {demo && (
                    <a
                      href={demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[0.76rem] text-blue-500 dark:text-blue-400 hover:text-gray-900 dark:hover:text-zinc-50 transition-all duration-200"
                    >
                      Live Site →
                    </a>
                  )}
                  {note && (
                    <span className="text-[0.76rem] text-gray-500 dark:text-zinc-400">
                      {note}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
          <div className={`flex items-center justify-center py-2 ${showAll ? "sm:col-span-2" : ""}`}>
            <button
              type="button"
              className="btn"
              onClick={toggleShowAll}
              aria-expanded={showAll}
              aria-controls="project-list"
            >
              {showAll ? "Show less" : "See all"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
