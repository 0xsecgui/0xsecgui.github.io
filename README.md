# 0xSecGui — Personal Matrix Portfolio

A terminal-inspired personal portfolio for Guilherme Silva, built with plain HTML, CSS and JavaScript. It features a Matrix-style animated canvas, an interactive command terminal, categorized technologies, learning areas, selected projects and social links.


## Live identity and contact links

- **GitHub:** [github.com/0xsecgui](https://github.com/0xsecgui)
- **LinkedIn:** [linkedin.com/in/oguilhermes](https://www.linkedin.com/in/oguilhermes/)
- **Instagram:** [@0xsecgui](https://www.instagram.com/0xsecgui/)
- **Cyber Community:** [cybercommunity0x.lovable.app](https://cybercommunity0x.lovable.app/)
- **Link Hub:** [lp0xsecgui.lovable.app](https://lp0xsecgui.lovable.app/)

## Site sections

1. Profile and introduction
2. Professional strengths
3. Areas of interest: Ethical Hacking, Cyber Forensics, CTI, OSINT, Blue Team and DFIR
4. Stack & tools, grouped by category
5. Current learning
6. Education
7. Selected projects
8. Contact and social links

No GitHub statistics or Spotify widget are included by design.

## Project structure

```text
0xsecgui.github.io/
├── assets/
│   └── favicon.svg
├── index.html
├── style.css
├── script.js
├── PROFILE_README.md
└── README.md
```

`PROFILE_README.md` is a separate profile README draft. Copy its contents into the `README.md` file of the special public repository named `0xsecgui/0xsecgui`. The root `README.md` in this project documents the website itself.

## Preview locally

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension, or double-click it to open it in a browser.
4. Try terminal commands: `help`, `about`, `strengths`, `focus`, `stack`, `learning`, `projects`, `socials`, `slogan` and `clear`.

No build step, package manager or backend is required.

## Configuration

LinkedIn and Instagram are already configured in `script.js`:

```js
const SITE_CONFIG = {
  linkedin: "https://www.linkedin.com/in/oguilhermes/",
  instagram: "https://www.instagram.com/0xsecgui/",
  email: "YOUR-EMAIL@example.com"
};
```

Replace the email placeholder only when you want to publish a contact email. The email card remains inactive until a valid address is configured.

## Deploy with GitHub Pages

1. Create a repository named `0xsecgui.github.io` under the `0xsecgui` GitHub account.
2. Upload the **contents** of this folder to the repository root.
3. Review the files and confirm that no secrets, tokens or private information are included.
4. When ready to publish, make the repository public (GitHub Free requires a public repository for GitHub Pages).
5. Open **Settings → Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
6. Save and wait for the deployment to complete. The site address will be `https://0xsecgui.github.io/`.

## Accessibility and privacy

- Matrix animation respects `prefers-reduced-motion` and can be switched off.
- The layout adapts to mobile screens.
- Terminal commands are rendered as text, not HTML.
- No analytics, tracking scripts, GitHub statistics or Spotify integration are included.
- Review all content and links before publishing.
