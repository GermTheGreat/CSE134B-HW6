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
- access at https://fanciful-daffodil-d64888.netlify.app/, https://fanciful-daffodil-d64888.netlify.app/about/, change about to /contact/, /projects/, /experiments/, /resume/ to access other pages
- proof of changes can be seen by editing src/_includes/footer.html. Editing a single word or character, running the build with npm run build and then running a server should show the change across all pages that use footer.html. 
- commands to achieve the prior bullet: make the edit, npm run build, npm run preview, then access the pages from the server
- Ex. before: "Created by Jeremy Liu 2026" -> after: "Create by Jeremy Liu 2026" in /src/_includes/footer.html will produce a visible change that exemplifies the use of the template.

### Netlify
Netlify is able to reproduce the build: 
- Use build command "npm run build" to build
- The publish directory is _site
- The node version is 26.13.1, which is managed by the .node-version file. 

