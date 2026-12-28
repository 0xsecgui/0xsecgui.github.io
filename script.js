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
      "slogan     — personal motto",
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

  function runCommand(rawCommand) {
    const command = rawCommand.trim().toLowerCase();
    if (!command || !output) return;
    appendTerminalLine(`root@0xsecgui:~$ ${rawCommand}`, "command-echo");

    if (command === "clear") {
      output.replaceChildren();
      return;
    }

    const response = commandResponses[command];
    if (!response) {
      appendTerminalLine(`Command not found: ${command}. Type "help" to see available commands.`, "output-error");
      return;
    }
    response.forEach((line) => appendTerminalLine(line));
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
})();
