![README.md](/public/global/website.png)

# LIVE DEMO

- Official: https://tnguyenwin.pages.dev
- Backup: https://tnguyenwin.github.io

# INSTALL INSTRUCTIONS

```batch
bun pm trust sqlite3 && bun install
```

# DEVELOPMENT NOTES

### KNOWN BUGS

- [DEVELOPMENT] Page scroll location is not remembered on refresh (possibly due to mounting).

### KNOWN REQUESTS

    - Make pinned banner dismissible.
    - Allow mousewheel camera rotation for 3D models.
    - Add smooth theme toggle transition.

### TODO

- HEADER
    - Fix mobile icon aligned to left (not right) when zoomed-in.
    - Implement dropdown menus for mobile navbar.
    - Complete breadcrumbs for non-home pages.
- HOMEPAGE
    - Improve 3D models.
    - Add mobile, touch-based visibility toggling for 3D model credits.
    - Add showcase and/or skills sections'.
- BLOG
    - Complete individual blog pages.
    - Use Jekyll for Blog page by using custom \_config.yml file in Blog directory (OR) make Blog page use Markdown instead of Database and make Showcase page use Database instead.
- PORTFOLIO
    - Fix slow hyperlink icon color change on hover for portfolio items.
    - Add custom icons per project.
    - Add lengthier descriptions of each project.
    - Add more first person demos (ThreeJS, BabylonJS, PlayCanvas, GDevelop, Defold, etc.).
    - Add LCC fetch emails from course app.
    - Searchable skills.
- SKILLS
    - Searchable skills.
- SKILLS & COURSES
    - Replace string system with JSON system.
- RESUME
    - Complete resume page.
- MISC
    - Migrate deprecated Wrangler CLI to new CF CLI.
    - Add more gradients to background.
    - Add motion safe/reduced classes to compliment transition classes.
    - Convert responsive breakpoints to "md" instead of "lg".
    - Convert all appropriate event handlers into one file to prevent unnessary duplicate events.
    - Convert all text to CMS for language selector and technology showcasing.
    - Convert Draco libraries to JS imports instead of using public directory workaround.

### OTHER USED TECHNOLOGIES

- https://gltf.report
