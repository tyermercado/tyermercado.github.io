import React from "react";

const groups = [
  {
    title: "Experience",
    items: [
      { name: "Junior Programmer", date: "2026 – Now" },
      { name: "Data Entry Operator", date: "2025 – 2026" },
      { name: "Field Ops Business Manager, Associate", date: "2024 – 2025" },
    ],
  },
  {
    title: "Education",
    items: [
      {
        name: "BS Information Technology",
        detail: "University of Batangas",
        date: "2019 – 2023",
      },
    ],
  },
  {
    title: "Certifications",
    items: [
      { name: "Microsoft Azure Fundamentals", date: "2024" },
      { name: "Postman API Fundamentals Student Expert", date: "2024" },
      { name: "AWS Academy Graduate – Cloud", date: "2021" },
      { name: "DataCamp Associate Data Analyst in SQL" },
    ],
  },
];

const CareerCard = () => (
  <div className="bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.08] rounded-2xl p-7 lg:p-5 shadow-sm dark:shadow-none flex flex-col gap-5">
    {groups.map(({ title, items }) => (
      <div key={title}>
        <h3 className="text-[0.85rem] font-semibold text-gray-900 dark:text-zinc-50 mb-2.5">
          {title}
        </h3>
        <ul className="flex flex-col gap-2.5">
          {items.map(({ name, detail, date }) => (
            <li
              key={name}
              className="flex justify-between gap-3 text-[0.78rem] leading-snug"
            >
              <span className="text-gray-700 dark:text-zinc-300">
                {name}
                {detail && (
                  <span className="block text-gray-500 dark:text-zinc-400">
                    {detail}
                  </span>
                )}
              </span>
              {date && (
                <span className="flex-shrink-0 text-gray-500 dark:text-zinc-400">
                  {date}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default CareerCard;
