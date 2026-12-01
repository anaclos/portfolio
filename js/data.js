/*
 * The ONLY file you need to edit to personalize the portfolio:
 * GitHub user, contact links, skills and projects.
 */
const PORTFOLIO = {
  githubUser: "anaclos",

  contact: [
    { label: "GitHub",   value: "github.com/anaclos",                href: "https://github.com/anaclos" },
    { label: "LinkedIn", value: "linkedin.com/in/ana-clos-23b87113", href: "https://www.linkedin.com/in/ana-clos-23b87113" }
  ],

  skills: [
    "C#", ".NET", "C++", "Java", "PHP",
    "TCP / Sockets", "RFID", "OPC servers", "Zebra printers",
    "Windows IoT", "Technical documentation", "Customer support"
  ],

  // Each project: name, short description, technologies, repo link and (optional) live site link.
  projects: [
    {
      name: "WaterLogger",
      description: "Web app to log how much water you drink and when. Each entry stores the date, quantity and unit of measure (glass, bottle or big bottle) in a SQLite database. The unit of measure was added to the records.",
      tech: ["C#", "ASP.NET Core", "Razor Pages", "SQLite"],
      repo: "https://github.com/anaclos/CodeReviews.MVC.WaterLogger",
      demo: ""
    },
    {
      name: "ExcelReader",
      description: "Console application that reads an Excel file and saves its data (inventory) in a SQL Server database. The file and the connection are configured in appsettings.json.",
      tech: ["C#", "SQL Server", "Excel"],
      repo: "https://github.com/anaclos/CodeReviews.Console.ExcelReader",
      demo: ""
    },
    {
      name: "SportsResults",
      description: "Console application that reads sports results from a website once a day and sends them by email. The mail account and recipients are configured in appsettings.json.",
      tech: ["C#", "Web scraping", "Email"],
      repo: "https://github.com/anaclos/CodeReviews.Console.SportsResults",
      demo: ""
    },
    {
      name: "This portfolio",
      description: "Static, responsive and accessible website built with plain HTML, CSS and JavaScript.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/anaclos/portfolio",
      demo: "https://anaclos.github.io/portfolio/"
    }
  ]
};
