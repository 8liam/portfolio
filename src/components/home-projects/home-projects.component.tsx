"use client";

import { useState } from "react";

import { projectsData } from "@/src/lib/archive/archive-data";

import { HOME_PROJECTS_CONFIG as config } from "./home-projects.config";

const { className } = config;

export function HomeProjects() {
  const projects = projectsData.projects;
  const [activeId, setActiveId] = useState<number | undefined>(projects[0]?.id);
  const active = projects.find((project) => project.id === activeId);

  return (
    <section id={config.id} className={className.section}>
      <h2 className={className.heading}>{config.heading}</h2>
      <div className={className.layout}>
        <ul className={className.list}>
          {projects.map((project, index) => {
            const href = project.url ?? project.githubURL;
            return (
              <li key={project.id} onMouseEnter={() => setActiveId(project.id)}>
                <a
                  href={href}
                  target={config.linkTarget}
                  rel={config.linkRel}
                  onFocus={() => setActiveId(project.id)}
                  className={`${className.row} ${
                    project.id === activeId ? className.rowActive : className.rowIdle
                  }`}
                >
                  <span className={className.index}>
                    {String(index + 1).padStart(config.indexPad, "0")}
                  </span>
                  <span className={className.name}>{project.name}</span>
                  <span aria-hidden className={className.arrow}>
                    ↗
                  </span>
                  <span className={className.tagline}>{project.tagline}</span>
                  <span className={className.inlineDetail}>{project.description}</span>
                </a>
              </li>
            );
          })}
        </ul>
        {active && (
          <aside className={className.panel} aria-live="polite">
            <h3 className={className.panelTitle}>{active.name}</h3>
            <p className={className.panelBody}>{active.description}</p>
            <ul className={className.chips}>
              {active.languages.map((language) => (
                <li key={language} className={className.chip}>
                  {language}
                </li>
              ))}
            </ul>
            {active.githubURL && (
              <a
                href={active.githubURL}
                target={config.linkTarget}
                rel={config.linkRel}
                className={className.sourceLink}
              >
                {config.sourceLabel}
              </a>
            )}
          </aside>
        )}
      </div>
    </section>
  );
}
