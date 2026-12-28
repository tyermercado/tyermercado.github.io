import React from "react";

const groups = [
  {
    title: "Web",
    skills: ["Laravel", "PHP", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Desktop & Mobile",
    skills: ["C#", ".NET", "WPF", "Flutter", "Dart"],
  },
  {
    title: "Data & APIs",
    skills: ["MySQL", "SQLite", "Entity Framework Core", "REST APIs"],
  },
  {
    title: "AI & OCR",
    skills: ["Claude", "Codex", "Qwen3-VL", "Ollama", "vLLM", "RunPod"],
  },
  {
    title: "Testing & Tools",
    skills: ["Pest PHP", "xUnit", "MSTest", "GitHub Actions", "Git", "Postman"],
  },
  {
    title: "Also Worked With",
    skills: ["React", "TypeScript", "Vue", "PostgreSQL", "SQL Server", "Python", "Java"],
  },
];

const Experience = () => {
  return (
    <section id="experience">
      <div className="section-card">
        <div>
          <h5 className="section-label">Tech Stack</h5>
        </div>
        <div className="flex flex-col gap-6">
          {groups.map(({ title, skills }) => (
            <div key={title}>
              <h3 className="text-[0.68rem] tracking-[0.18em] uppercase font-medium text-gray-400 dark:text-zinc-500 mb-3">
                {title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((name) => (
                  <div key={name} className="chip">
                    <span className="text-[0.8rem] font-medium text-gray-900 dark:text-zinc-50">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
