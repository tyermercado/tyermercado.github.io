import React from "react";
import { BsLinkedin, BsGithub } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";
import CareerCard from "./CareerCard";

const Sidebar = () => {
  return (
    <aside className="flex flex-col gap-5 lg:sticky lg:top-6">
      {/* On smaller screens this card sits under About instead (see App.jsx) */}
      <div className="hidden lg:block">
        <CareerCard />
      </div>

      {/* Quick Contact */}
      <div className="bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.08] rounded-2xl p-5 shadow-sm dark:shadow-none">
        <h3 className="text-[0.85rem] font-semibold text-gray-900 dark:text-zinc-50 mb-4">
          Get In Touch
        </h3>
        <div className="flex flex-col divide-y divide-black/[0.06] dark:divide-white/[0.06]">
          {[
            {
              icon: <MdOutlineEmail />,
              label: "leinster.tyer12@gmail.com",
              href: "mailto:leinster.tyer12@gmail.com",
            },
            {
              icon: <BsLinkedin />,
              label: "tyer-leinster-mercado",
              href: "https://www.linkedin.com/in/tyer-leinster-mercado-773aa6211/",
            },
            {
              icon: <BsGithub />,
              label: "github.com/tyermercado",
              href: "https://github.com/tyermercado",
            },
          ].map(({ icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 py-2.5 text-[0.78rem] text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-50 transition-all duration-200 overflow-hidden"
            >
              <span className="text-blue-500 dark:text-blue-400 text-[0.95rem] flex-shrink-0">
                {icon}
              </span>
              <span className="truncate">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
