(() => {
  "use strict";

  const canvas = document.getElementById("matrix-canvas");
  const toggle = document.getElementById("matrix-toggle");
  const toggleLabel = document.getElementById("matrix-toggle-label");
  const output = document.getElementById("terminal-output");
  const form = document.getElementById("terminal-form");
  const input = document.getElementById("terminal-input");
  const year = document.getElementById("current-year");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (year) year.textContent = String(new Date().getFullYear());

  // Matrix rain background -------------------------------------------------
  let matrixEnabled = !reducedMotion;
  let animationFrame = 0;
  let columns = [];
  let canvasWidth = 0;
  let canvasHeight = 0;
  let lastFrame = 0;
  const ctx = canvas ? canvas.getContext("2d") : null;
  const glyphs = "アイウエオカキクケコサシスセソタチツテトナニヌネノ012345789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&+-<>";
  const fontSize = 14;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(canvasHeight * dpr);
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    columns = Array.from({ length: Math.ceil(canvasWidth / fontSize) }, () => Math.random() * -80);
  }

  function drawMatrix(timestamp = 0) {
    if (!ctx || !matrixEnabled) return;
    if (timestamp - lastFrame < 42) {
      animationFrame = window.requestAnimationFrame(drawMatrix);
      return;
    }
    lastFrame = timestamp;
    ctx.fillStyle = "rgba(5, 9, 7, 0.085)";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.font = `${fontSize}px ${getComputedStyle(document.documentElement).getPropertyValue("--mono") || "monospace"}`;
    for (let i = 0; i < columns.length; i += 1) {
      const char = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
      const x = i * fontSize;
      const y = columns[i] * fontSize;
      ctx.fillStyle = Math.random() > 0.985 ? "#d8ffe3" : "#27c765";
      ctx.fillText(char, x, y);
      if (y > canvasHeight && Math.random() > 0.975) columns[i] = Math.random() * -25;
      columns[i] += 0.55 + Math.random() * 0.35;
    }
    animationFrame = window.requestAnimationFrame(drawMatrix);
  }

  function setMatrixEnabled(enabled) {
    matrixEnabled = Boolean(enabled) && !reducedMotion;
    if (!canvas || !ctx) return;
    if (matrixEnabled) {
      canvas.style.opacity = "0.20";
      if (toggle) toggle.setAttribute("aria-pressed", "true");
      if (toggleLabel) toggleLabel.textContent = "MATRIX ON";
      window.cancelAnimationFrame(animationFrame);
      resizeCanvas();
      animationFrame = window.requestAnimationFrame(drawMatrix);
    } else {
      window.cancelAnimationFrame(animationFrame);
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      canvas.style.opacity = "0";
      if (toggle) toggle.setAttribute("aria-pressed", "false");
      if (toggleLabel) toggleLabel.textContent = "MATRIX OFF";
    }
  }

  if (canvas && ctx) {
    resizeCanvas();
    if (matrixEnabled) setMatrixEnabled(true);
    else setMatrixEnabled(false);
    window.addEventListener("resize", () => {
      resizeCanvas();
      if (!matrixEnabled && ctx) ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    }, { passive: true });
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      if (reducedMotion) {
        toggleLabel.textContent = "REDUCED MOTION";
        return;
      }
      setMatrixEnabled(!matrixEnabled);
    });
  }

  // Interactive terminal --------------------------------------------------
  const commandResponses = {
    help: [
      "Available commands:",
      "about      — profile and background",
      "strengths  — professional strengths",
      "focus      — areas of interest",
      "learning   — current learning topics",
      "stack      — tools grouped by category",
      "projects   — current project statuses",
      "socials    — contact links",
      "clear      — clear terminal output"
    ],
    about: [
      "Guilherme Silva | Portugal",
      "IT Support professional with a growing focus on Cybersecurity.",
      "Interests: Ethical Hacking, Cyber Forensics, CTI and OSINT.",
      "4r3 y0u s3cur3?"
    ],
    strengths: [
      "CORE STRENGTHS", "- IT troubleshooting and technical support",
      "- Analytical thinking and investigation", "- Technical documentation",
      "- Continuous learning and adaptability"
    ],
    focus: [
      "AREAS OF INTEREST", "- Ethical Hacking", "- Cyber Forensics",
      "- Cyber Threat Intelligence (CTI)", "- OSINT", "- Blue Team and DFIR"
    ],
    learning: [
      "CURRENT DEVELOPMENT", "- IT support and troubleshooting",
      "- Networking and infrastructure", "- Windows, Linux and Active Directory fundamentals",
      "- Digital forensics and incident investigation", "- Blue Team and SOC fundamentals",
      "- Python and PowerShell automation"
    ],
    stack: [
      "OPERATING SYSTEMS: Windows | Linux | Kali Linux",
      "SECURITY & FORENSICS: Wireshark | Autopsy | Volatility | Sysmon",
      "SCRIPTING: Python | PowerShell",
      "WEB & VERSION CONTROL: HTML | CSS | JavaScript | Git | GitHub",
      "Tools and proficiency vary by topic."
    ],
    projects: [
      "PROJECT_001 | Cyber Community by 0xSecGui",
      "Status: Projeto em andamento", "",
      "PROJECT_002 | Road to Root", "Status: Em breve",
      "Project links will be added when they are ready for public release."
    ],
    socials: [
      "LINKEDIN: linkedin.com/in/oguilhermes/",
      "INSTAGRAM: instagram.com/0xsecgui/",
      "GITHUB: github.com/0xsecgui"
    ],
    slogan: ["4r3 y0u s3cur3?", "Question everything. Secure what matters."]
  };

  function appendTerminalLine(text, className = "output-line") {
    if (!output) return;
    const line = document.createElement("p");
    line.className = className;
    line.textContent = text || "\u00a0";
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  function showInterfaceSequence() {
    // Hidden, client-side visual sequence. It is intentionally absent from help.
    try {
      if (sessionStorage.getItem("ui-sequence-v1") === "1") {
        appendTerminalLine("Sequence already viewed in this session.", "output-muted");
        return;
      }
      sessionStorage.setItem("ui-sequence-v1", "1");
    } catch (_) { /* Continue if session storage is unavailable. */ }

    const overlay = document.createElement("section");
    overlay.className = "fx-layer";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Interface sequence");

    const panel = document.createElement("div");
    panel.className = "fx-frame";
    const close = document.createElement("button");
    close.className = "fx-dismiss";
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "Close interface");
    const status = document.createElement("p");
    status.className = "fx-state";
    status.textContent = "// INCOMING TRANSMISSION";
    const title = document.createElement("h2");
    title.className = "fx-heading";
    title.textContent = "UNAUTHORIZED CURIOSITY DETECTED";
    const messages = document.createElement("div");
    messages.className = "fx-log";
    const skull = document.createElement("div");
    skull.className = "fx-mark glitch";
    skull.setAttribute("role", "img");
    skull.setAttribute("aria-label", "Original 0xSecGui pixel skull");

    const skullFrameA = document.createElement("pre");
    skullFrameA.className = "fx-skull-frame fx-skull-a";
    skullFrameA.textContent = String.raw`             .-""""""""-.
          .-'  .-""""-.  '-.
        .'    /  .--.  \    '.
       /     |  /    \  |     \
      ;      | |  0x  | |      ;
      |      |  \____/  |      |
      |   .--'          '--.   |
      |  /   .--.    .--.   \  |
      | |   /####\  /####\   | |
      | |  |######||######|  | |
      | |   \####/  \####/   | |
      |  \      .----.      /  |
      ;   '.___/ .--. \__.'   ;
       \       .'    '.       /
        '.__.-'  /\  '-.__.'
             ___/  \___
           .'  _    _  '.
          /___/ |__| \___\
          | |  | || |  | |
          |_|__|_||_|__|_|`;

    const skullFrameB = document.createElement("pre");
    skullFrameB.className = "fx-skull-frame fx-skull-b";
    skullFrameB.textContent = String.raw`             .-""""""""-.
          .-'  .-""""-.  '-.
        .'    /  .--.  \    '.
       /     |  /    \  |     \
      ;      | |  0x  | |      ;
      |      |  \____/  |      |
      |   .--'          '--.   |
      |  /   .--.    .--.   \  |
      | |   /@@@@\  /@@@@\   | |
      | |  |@@@@@@||@@@@@@|  | |
      | |   \@@@@/  \@@@@/   | |
      |  \      .----.      /  |
      ;   '.___/ .--. \__.'   ;
       \       .'    '.       /
        '.__.-'  /\  '-.__.'
             ___/  \___
           .'  _    _  '.
          /___/ |__| \___\
          | |  | || |  | |
          |_|__|_||_|__|_|`;
    skull.append(skullFrameA, skullFrameB);
    const legends = document.createElement("p");
    legends.className = "fx-archive";
    legends.textContent = "ELLIOT ALDERSON // KEVIN MITNICK // THE ONES WHO QUESTIONED THE SYSTEM";
    const access = document.createElement("div");
    access.className = "fx-clearance";
    access.textContent = "ACCESS GRANTED  /  CLASSIFICATION: 0xSECGUI  /  CLEARANCE LEVEL: ROOT";
    const footer = document.createElement("p");
    footer.className = "fx-signature";
    footer.textContent = "NOT EVERYONE FINDS THE WAY IN.\nWELCOME, FRIEND.";
    panel.append(close, status, title, messages, skull, legends, access, footer);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    const sequence = [
      "A trace has been detected...",
      "Checking identity................ [UNKNOWN]",
      "Looking for a way in............ [FOUND]",
      "You were not supposed to find this."
    ];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timerIds = [];
    const dismiss = () => {
      timerIds.forEach(clearTimeout);
      overlay.classList.add("fx-hide");
      window.setTimeout(() => overlay.remove(), reduced ? 0 : 350);
      document.removeEventListener("keydown", onEscape);
    };
    const onEscape = (event) => { if (event.key === "Escape") dismiss(); };
    close.addEventListener("click", dismiss);
    document.addEventListener("keydown", onEscape);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) dismiss(); });

    sequence.forEach((line, index) => {
      const id = window.setTimeout(() => {
        const item = document.createElement("p");
        item.textContent = "> " + line;
        messages.appendChild(item);
      }, reduced ? 0 : 650 * (index + 1));
      timerIds.push(id);
    });
    const revealId = window.setTimeout(() => overlay.classList.add("fx-active"), reduced ? 0 : 3400);
    timerIds.push(revealId);
    const autoCloseId = window.setTimeout(dismiss, reduced ? 9000 : 11500);
    timerIds.push(autoCloseId);
    close.focus();
  }

  function runCommand(rawCommand) {
    if (!output) return;
    // Check the special input before the standard command allowlist.
    // Exact match only: case, spaces, punctuation and spelling must match.
    if (rawCommand === ["4r3", "y0u", "s3cur3?"].join(" ")) {
      appendTerminalLine("root@0xsecgui:~$ ***************", "command-echo");
      showInterfaceSequence();
      return;
    }
    // This is a closed, client-side demo: accept one exact allowlisted word only.
    // No shell, eval, network request, SQL, or dynamic code execution exists here.
    const command = String(rawCommand || "").trim().toLowerCase();
    const allowedCommands = new Set([...Object.keys(commandResponses), "clear"]);
    if (!/^[a-z]{1,24}$/.test(command) || !allowedCommands.has(command)) {
      appendTerminalLine("Only the listed demo commands are available. Type help to see them.", "output-error");
      return;
    }

    appendTerminalLine(`root@0xsecgui:~$ ${command}`, "command-echo");
    if (command === "clear") {
      output.replaceChildren();
      return;
    }

    commandResponses[command].forEach((line) => appendTerminalLine(line));
  }

  if (form && input) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      runCommand(input.value);
      input.value = "";
    });
  }

  document.querySelectorAll("[data-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.getAttribute("data-command");
      if (command) runCommand(command);
      if (input) input.focus();
    });
  });

  // Basic image and page-save deterrents (not DRM; the image remains publicly accessible).
  const profilePhoto = document.querySelector(".hero-photo");
  if (profilePhoto) {
    profilePhoto.addEventListener("contextmenu", (event) => event.preventDefault());
    profilePhoto.addEventListener("dragstart", (event) => event.preventDefault());
  }

  // Discourage common save-page / view-source shortcuts. This cannot prevent
  // screenshots, browser developer tools, caches, or direct network access.
  document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const modifier = event.ctrlKey || event.metaKey;
    const savePage = modifier && (key === "s" || (event.shiftKey && key === "s"));
    const viewSource = modifier && key === "u";
    if (savePage || viewSource) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
})();
