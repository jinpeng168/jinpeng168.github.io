# Peng Jin — Academic Personal Homepage

Pure static HTML / CSS / vanilla JavaScript academic homepage for **Prof. Peng Jin (金澎)**, Leshan Normal University. No external CDN or build step required.

## File Structure

```text
├── index.html          # Biography, quick links, research interests, service, books, honors
├── publication.html    # 23 selected publications with topic filters, verified links, and BibTeX copy
├── projects.html       # 11 research projects led and 8 listed granted invention patents
├── teaching.html       # 2 teaching reform projects (ready to add course slides/PPTs)
└── assets/
    ├── style.css       # Shared stylesheet (responsive & print-friendly)
    ├── publications.js # Topic filtering and BibTeX expand/copy script
    └── avatar.jpg      # Portrait photo (600×840, optimized from the provided PNG)
```

## Notes for Deployment to GitHub Pages

Upload the following items directly to the root of `https://github.com/MR-LYW/mr-lyw.github.io` (do **not** upload `test.zip`, `金澎简历202607.doc`, or the original 2.3 MB PNG unless you want them publicly accessible):

- `index.html`
- `publication.html`
- `projects.html`
- `teaching.html`
- `assets/`
- `README.md` (optional)

> Remember to delete old test files (`pub/`, `teaching/`, `assets/avatar.svg`, `assets/book-cover.svg`, `assets/research-overview.svg`) on the GitHub repository if you no longer want the earlier demo files online.

## Adding Teaching PPTs / Paper PDFs Later

- Place course slides in a new `teaching/` folder (e.g., `teaching/Lecture1.pptx`), then uncomment and update the Courses block in `teaching.html`.
- Place local paper PDFs in a new `pub/papers/` folder if needed, and link them as `pub/papers/filename.pdf` in `publication.html`.
- When adding a new paper entry in `publication.html`, keep `aria-controls` and `id` unique for each BibTeX box.
