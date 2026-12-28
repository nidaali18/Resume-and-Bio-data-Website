# Resume and Bio-data Website (Web Technology Lab)

## Folder structure
    portfolio/
    ├── index.html      Home
    ├── resume.html     Resume
    ├── biodata.html    Bio-data
    ├── contact.html    Contact form
    ├── css/style.css   Styling
    ├── js/script.js    jQuery and JavaScript
    └── README.md

## Replace before submitting
- Every yellow [placeholder] in the four HTML files. Remove the `<span class="fill">` around it too.
- `data-to="your.email@example.com"` in contact.html.
- Photo: add `photo.jpg` to the folder, then in index.html replace `Your photo` with `<img src="photo.jpg" alt="My photo">`.
- "My Portfolio" in the header and title, if you like.
- Everything here becomes public once hosted. Consider giving only your town as the address and leaving out your birth date if your lab allows it.

## Run locally
Unzip and double-click index.html (internet is needed for jQuery).
Or use VS Code with the Live Server extension.

## Host on GitHub Pages
1. Create an account at github.com.
2. New repository, name it `portfolio`, choose Public, create it.
3. Add file > Upload files. Drag in the CONTENTS of the portfolio folder (keep css and js as folders). Commit.
4. Settings > Pages. Source: "Deploy from a branch". Branch: main, folder: / (root). Save.
5. Wait a few minutes, then open https://YOUR-USERNAME.github.io/portfolio/
(Vercel also works: Add New > Project > import the repository > Deploy.)

## Technologies
- HTML5: page structure using header, nav, main, section, footer, table and form.
- CSS3: variables, flexbox, grid, transitions, media queries for responsive and print layouts.
- JavaScript: validation rules, localStorage, printing, mailto link.
- jQuery: events, slideToggle menu, fadeIn cards, collapse sections, class changes.
- GitHub Pages: free static hosting.

## Viva questions
1. What is HTML5 semantic markup? Tags that describe their content, such as nav and section.
2. Class vs ID? A class can be reused; an ID must be unique on a page.
3. Explain the box model. Content, padding, border, margin.
4. What does box-sizing: border-box do? Width includes padding and border.
5. What is responsive design? A layout that adapts to screen size, here with flexbox and media queries.
6. Why the viewport meta tag? So phones use their real width instead of a zoomed-out desktop page.
7. What is jQuery? A JavaScript library that simplifies DOM handling, events and effects.
8. What does $(function(){}) do? Runs code once the DOM is ready.
9. Why e.preventDefault()? It stops the normal form submit so we can validate first.
10. What is a regular expression? A pattern used to check text such as email or phone.
11. What is localStorage? Browser storage that stays after the page closes; it keeps the theme.
12. Client-side vs server-side validation? Browser checks give quick feedback but can be bypassed; server checks are trusted.
13. Does the contact form send mail itself? No. It opens the visitor's email app using mailto.
14. Static vs dynamic website? Static serves fixed files; dynamic builds responses on a server.
15. Why external CSS and JS files? Reuse across pages, easier maintenance, browser caching.

## Requirement checklist
- [ ] Home, Resume, Bio-data and Contact pages open from the menu
- [ ] Home: introduction, profile, skills and education overview
- [ ] Resume: objective, education, skills, projects, certifications, achievements, strengths
- [ ] Bio-data: name, date of birth, gender, nationality, languages, address, education, hobbies
- [ ] Contact: email, phone, form shows errors for wrong input
- [ ] Same header and footer on all pages
- [ ] Works on phone, tablet and desktop
- [ ] Dark mode, menu, collapse and print buttons work
- [ ] All yellow placeholders replaced
- [ ] Website hosted and live link opens
