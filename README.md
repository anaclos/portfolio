# Ana's Portfolio

Static personal website, made as the closing project of the console projects of The C# Academy.

**Published site:** https://anaclos.github.io/portfolio/

## What it does

It is a single page (one-page), with sections you go through by scrolling, that presents who I am and which projects I have done:

* **Hero** (top section), with my name, my role, the **Download Resume** button and an overview of the languages I have used.
* **About me**, with a short description and my technologies and areas.
* **My work**, with cards for my projects and links to their GitHub repositories.
* **Contact**, with links to GitHub and LinkedIn.
* **Footer**.

## Installation and running

No installation is needed. There are two ways:

1. **View it in the browser:** go to https://anaclos.github.io/portfolio/
2. **Download it and open it:** in this repository click **Code → Download ZIP**, unzip the folder and open the `index.html` file by double-clicking it. It opens in the browser.

## How it works

The site has five main files:

```
portfolio/
├── index.html        # Structure and texts of the page
├── css/styles.css    # Styles and responsive design
├── js/data.js        # My data: projects, technologies and contact links
├── js/main.js        # Builds the cards and handles the menu
└── assets/Ana_CV.pdf # Resume downloaded with the hero button
```

1. `index.html` defines the structure and the fixed texts. The technologies, projects and contact sections are left empty in the HTML.
2. `data.js` stores in a single object (`PORTFOLIO`) my GitHub user, the contact links, the technologies and the list of projects.
3. `main.js` reads that object and creates on the page the project cards, the technology tags and the contact list.

To add a new project, it is enough to add a block to the `projects` list in `data.js`, without touching the HTML.

## Architectural decisions

* **Static site with plain HTML, CSS and JavaScript.** The assignment asks for a static site, and a presentation page does not need a framework. This way the site loads fast, does not depend on build tools and is published directly on GitHub Pages.
* **Data separated from the code (`data.js`).** The texts that change over time (projects, technologies, contact) are kept apart from the structure of the page, so they can be updated in a single place.
* **Responsive design.** It uses CSS Grid and Flexbox, and a hamburger-style menu on small screens.
* **Basic accessibility**, designed for people who navigate with a keyboard or a screen reader.

## Reflection on my development experience

* I chose plain HTML, CSS and JavaScript because it is the simplest technology and I do not yet have more advanced knowledge of web design.
* I uploaded the portfolio to GitHub Pages with Claude's guidance. Uploading it and getting it to work was a challenge.
* After progressing through the web content of the course, I would like to modify the portfolio and make it more attractive.
