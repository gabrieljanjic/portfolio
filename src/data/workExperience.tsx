type WorkExperienceItem = {
  id: number;
  position: string;
  company: string;
  description: string;
  start: string;
  end: string;
  workType: string;
};

const workExperienceData: WorkExperienceItem[] = [
  {
    id: 1,
    position: "Full-stack developer",
    company: "Startup Project",
    description:
      "Developing a full-stack web application using React, TypeScript, C#/.NET, and SQL to simplify academic appointment processes. Responsible for frontend, backend, API, database, and authentication development. Functional prototype with interest from potential users.",
    start: "October 2026",
    end: "Present",
    workType: "Part-time",
  },
  {
    id: 2,
    position: "Full-stack developer / IT Helpdesk",
    company: "EHS d.o.o",
    description:
      "Develop and maintain a radiology application used by major hospitals and healthcare institutions across Croatia, working with .NET and ASP.NET MVC architecture. Provide IT helpdesk and technical support for healthcare institutions, resolving software and user-related issues. ",
    start: "June 2026",
    end: "Present",
    workType: "Full-time",
  },
  {
    id: 3,
    position: "Full-stack developer",
    company: "Ergo-net d.o.o",
    description:
      "Worked 8 months at an accounting company, maintaining and improving the client-facing application. Developed new features, fixed bugs, designed UI, and created APIs using HTML, CSS, Bootstrap, JavaScript, PHP (Laravel), and SQL, both independently and in a team.",
    start: "May 2025",
    end: "December 2025",
    workType: "Full-time",
  },
];

export default workExperienceData;
