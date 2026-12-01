const experience = [
  {
    company: "Trayecto",
    role: "Software Engineer Intern",
    period: "June 2026 — present",
    description: "Migrated the Universidad del Transporte codebase to .NET 10 and Angular 21, using Claude Code to speed up error triage. Built full-stack tracking for tractor driving practice and set up Azure DevOps pipelines for four environments.",
  },
  {
    company: "Softtek",
    role: "Software Engineer Intern",
    period: "June — December 2026",
    description: "On the Innovation Team, I work on an enterprise membership platform with Next.js, NestJS, SQL Server, and Azure: 39 fixes and 4 features across 18 approved pull requests, including member search, identity validation, and an audit-backed change log.",
  },
  {
    company: "Cipheria",
    role: "Full Stack Developer",
    period: "June — September 2025",
    description: "Designed, built, and deployed the startup’s website with React, Firebase, and Tailwind CSS. I worked with the founders on reusable UI components, code reviews, and a design that reflected the brand.",
  },
]

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <h2 className="section-title" id="experience-title">Experience</h2>
      <ul className="experience-list">
        {experience.map((job) => (
          <li key={job.company}>
            <div>
              <h3>{job.company}</h3>
              <p className="experience-period">{job.period}</p>
            </div>
            <div>
              <p className="experience-role">{job.role}</p>
              <p className="experience-description">{job.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
