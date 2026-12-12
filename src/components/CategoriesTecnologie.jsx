import React from "react";
import { useDarkMode } from "./Settingsmanager";
import { useTranslation } from "react-i18next";

const technologies = [
  {
    title: "Frontend",
    description: "Desarrollo de interfaces web modernas y responsivas.",
    items: ["JavaScript", "React", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "SAP UI5"],
  },
  {
    title: "Backend y bases de datos",
    description: "Desarrollo de APIs, lógica de negocio y bases de datos.",
    items: ["Node.js", "Express.js", "Python", "MongoDB", "MySQL", "PostgreSQL", "SAP HANA"],
  },
  {
    title: "Ecosistema SAP",
    description: "Desarrollo e integración de soluciones empresariales sobre SAP.",
    items: ["SAP BTP", "SAP Integration Suite", "SAP Build Process Automation", "SAP CAP", "SAP UI5", "Cloud Foundry", "CDS", "XSJS"],
  },
  {
    title: "Integración",
    description: "Comunicación entre sistemas y servicios empresariales.",
    items: ["REST APIs", "SOAP", "OData", "JSON", "XML", "OAuth 2.0", "JWT"],
  },
];

const TechnologiesSection = () => {
  const { isDarkMode } = useDarkMode();
  const { t } = useTranslation();

  return (
    <section className="w-full">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#354A5F] dark:text-[#F5F6F7] mb-2">
          {t("technologies.title", "Tecnologías")}
        </h2>
        <p className="text-base leading-7 text-[#6a6d70] dark:text-[#b9c5d1]">
          {t("technologies.description", "Conjunto de tecnologías utilizadas en el desarrollo de aplicaciones, integraciones y soluciones empresariales.")}
        </p>
      </div>

      {/* Disposición fluida basada en filas lisas (sin contenedor "Card") */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        {technologies.map((category) => (
          <div
            key={category.title}
            className="py-3 border-b border-[#e8eaed] dark:border-[#2a333d]"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-[#354A5F] dark:text-[#F5F6F7] mb-1">
              {category.title}
            </h3>
            
            <p className={`text-sm leading-6 mb-3 ${isDarkMode ? "text-[#b9c5d1]" : "text-[#6a6d70]"}`}>
              {category.description}
            </p>

            {/* Badges tipo SAP Horizon: limpios, sobrios y sin estridencia */}
            <div className="flex flex-wrap gap-1.5">
              {category.items.map((tech) => (
                <span
                  key={tech}
                  className="
                    inline-flex items-center px-2.5 py-1 rounded-md
                    text-xs font-mono font-medium
                    bg-gray-100/70 dark:bg-[#1d232a]
                    text-[#354A5F] dark:text-[#F5F6F7]
                    border border-[#d9d9d9]/60 dark:border-[#3c4854]/60
                    hover:border-[#0070d2] dark:hover:border-[#4DB1FF]
                    transition-colors duration-150
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechnologiesSection;