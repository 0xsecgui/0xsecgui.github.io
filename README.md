# 0xSecGui — Personal Cybersecurity Website

A personal portfolio and link hub for Guilherme Silva, built with plain HTML, CSS and JavaScript.

**Tagline:** `4r3 y0u s3cur3?`

## Project files

```text
0xsecgui.github.io/
├── assets/
│   └── favicon.svg
├── index.html
├── style.css
├── script.js
└── README.md
```

Keep these names and paths unchanged. `index.html` must remain in the repository root for GitHub Pages to find the website.

## Features

- Animated Matrix-style background with an on/off control.
- Interactive terminal with commands: `help`, `about`, `strengths`, `focus`, `learning`, `stack`, `projects`, `socials`, `slogan` and `clear`.
- Personal introduction, professional strengths, areas of interest and current learning topics.
- Tools grouped into categories.
- Project cards with status labels only. No external project links are included.
- Social links for LinkedIn, Instagram and GitHub.
- Responsive layout and reduced-motion support.
- No external libraries, fonts or runtime dependencies.

## Project visibility

Cyber Community by 0xSecGui is shown as **Projeto em andamento**.

Road to Root is shown as **Em breve**.

Neither project card contains an external destination. This website itself is the central page for professional and social links.

## Preview locally

You can open `index.html` directly in a browser. For a more reliable local preview, use Visual Studio Code with the Live Server extension and open `index.html` with Live Server.

## Publish with GitHub Pages

1. Create a repository named `0xsecgui.github.io` under the `0xsecgui` account.
2. Upload the contents of this folder to the repository root. Do not upload an extra enclosing folder.
3. Make the repository public when you are ready to publish (GitHub Free requires a public repository for GitHub Pages).
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/(root)`, then save.
7. Check the Pages deployment in the repository's **Actions** tab.

The expected website address is:

`https://0xsecgui.github.io/`

## Updating social links

The social links are set in `index.html`:

- LinkedIn: `https://www.linkedin.com/in/oguilhermes/`
- Instagram: `https://www.instagram.com/0xsecgui/`
- GitHub: `https://github.com/0xsecgui`

## Editing project status

Project cards are in the `#projects` section of `index.html`. Keep the cards as non-clickable `<article>` elements unless a project is ready for public release and you explicitly want to add a destination link.

## Accessibility and motion

The Matrix background can be disabled using the control in the top navigation. The site also respects the operating system's `prefers-reduced-motion` setting.
