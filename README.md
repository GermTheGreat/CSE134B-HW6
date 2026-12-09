# README

## Part 1 - 11ty
node -v: v26.13.1
npm -v: 11.20.0

Commands (Preview Static Server) (starting from base HW6 repo): 
- npm install - Outputs node_modules folder
- npm run build - Outputs _site folder
- npm run preview - Starts Static Server
- The site can be accessed at http://localhost:3000

Commands (Live-Update Dev Server) (starting from base HW6 repo):
- npm install - Outputs node_modules folder
- npm start - Starts Dev Server
- The site can be accessed at http://localhost:8080/

### Shared Layout
- src/_includes/base.html: used as a base for each of the pages accessible in the main nav, has a head, header, {{ content }}, which is filled by the main of the distinct html file, H1 of each page which is defined by the front-matter title, and footer.
- src/_includes/nav.html: Used for the main nav for each page to travel between pages, with aria-current for the current page. 
- src/_includes/footer.html: a basic footer template. 

### Deployed URLS with Shared Layout Usage
- index.html, about.html, contact.html, projects.html, experiments.html, resume.html all use the base, nav and footer template. 
- access at 
    - https://fanciful-daffodil-d64888.netlify.app/ 
    - https://fanciful-daffodil-d64888.netlify.app/about/
    - https://fanciful-daffodil-d64888.netlify.app/contact/
- proof of changes can be seen by editing src/_includes/footer.html. Editing a single word or character, running the build with npm run build and then running a server should show the change across all pages that use footer.html. 
- commands to achieve the prior bullet: make the edit, npm run build, npm run preview, then access the pages from the server
- Ex. before: "Created by Jeremy Liu 2026" -> after: "Create by Jeremy Liu 2026" in /src/_includes/footer.html will produce a visible change that exemplifies the use of the template.

### Netlify
Verified in the Netlify deploy log for the deploy of Dec 7, 2026:
- Build command: the log shows `$ npm run build` under "Build command from Netlify app".
- Publish directory: the log shows "Starting to deploy site from '_site'".
- Node version: the log shows "Attempting Node.js version '26.13.1' from .node-version".
- Netlify deploys from the most recent commit, and will be updated upon pushing. 

# Part 2 - Collections
The collection was based around projects. 
- Index: https://fanciful-daffodil-d64888.netlify.app/projects/
- 1st Detail Page: https://fanciful-daffodil-d64888.netlify.app/projects/basketball-game-database
- 2nd Detail Page: https://fanciful-daffodil-d64888.netlify.app/projects/nba-wingspan-project
- 3rd/New Detail Page: https://fanciful-daffodil-d64888.netlify.app/projects/portfolio-website

In the projects index, each project is shown with a link and summary from newest to oldest, base on date. Once you arrive on the detail page, you can see the date, the completion status (right now only "in-progress" and "complete" are styled), a progress bar if in-progress, a repo link, and an associated project year. New Detail Pages can be added by creating a markdown folder in the /src/projects folder. New pages require title, summary, status and date in the front-matter, while progress and repo are optional. Date must be yyyy-mm-dd or there will be compiling errors. Note that year is displayed because associated project dates are not exact. The collection aspect is achieved by chaining .md -> project.html -> base.html. This is because projects.json applies tags to each .md file so they are children of the projects page, and also applies the layout to projects.html in the _includes folder, which itself relies on base.html. Note that index.html is exempt. Therefore, when a user wishes to create a new projects page, they can simply create a markdown file in /src/projects, add the appropriate front-matter, and write an explanation underneath to explain the project more in-depth. 

An example front-matter is shown below. 
---
title: Bruh
summary: bruh
status: in-progress
date: 2026-09-20
---

