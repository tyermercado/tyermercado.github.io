import React from "react";

const About = () => {
  return (
    <section id="about">
      <div className="section-card">
        <div>
          <h5 className="section-label">About</h5>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-[0.9rem] text-gray-500 dark:text-zinc-400 leading-[1.85]">
            I'm{" "}
            <strong className="text-gray-900 dark:text-zinc-50 font-semibold">
              Tyer Leinster G. Mercado
            </strong>
            , a full-stack software developer from Batangas, Philippines. I'm the
            main developer of a barangay web portal built with Laravel and of its
            offline Flutter app for health workers. I also build C# and .NET
            desktop tools for reading historical records with AI, checking keyed
            data, and validating attendance.
          </p>
          <p className="text-[0.9rem] text-gray-500 dark:text-zinc-400 leading-[1.85]">
            I worked as a data entry operator before moving into programming, and I
            now develop, maintain, and enhance the keying software that operators
            use. Knowing the job helps me find ways to cut repeated typing and
            catch mistakes before a record is saved. I write tested, maintainable
            code and use AI tools like Claude and Codex to work efficiently.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
