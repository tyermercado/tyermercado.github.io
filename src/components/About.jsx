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
              Tyer Leinster Mercado
            </strong>
            , a full-stack software developer based in Batangas, Philippines. I
            began my career in Salesforce data management and data entry before
            becoming a programmer. My main skills are Laravel, PHP, C#/.NET,
            Flutter, and API development.
          </p>
          <p className="text-[0.9rem] text-gray-500 dark:text-zinc-400 leading-[1.85]">
            I develop and maintain a barangay web portal and the offline app its
            health workers use. I also create tools that read scanned records,
            check data, and validate attendance, and I help improve the software
            data entry operators type into.
          </p>
          <p className="text-[0.9rem] text-gray-500 dark:text-zinc-400 leading-[1.85]">
            I like making software that is dependable, simple to use, and saves
            people time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
