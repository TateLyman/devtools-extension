const BASE = "https://devtools-site-delta.vercel.app";

const tools = {
  dev: [
    { name: "JSON Formatter", icon: "{}", href: "/json-formatter" },
    { name: "Regex Tester", icon: ".*", href: "/regex-tester" },
    { name: "JWT Decoder", icon: "JWT", href: "/jwt-decoder" },
    { name: "Base64", icon: "B64", href: "/base64-encoder" },
    { name: "URL Encode", icon: "%", href: "/url-encoder" },
    { name: "Hash Gen", icon: "#", href: "/hash-generator" },
    { name: "Code Format", icon: "FT", href: "/code-formatter" },
    { name: "SQL Format", icon: "SQ", href: "/sql-formatter" },
    { name: "HTML→JSX", icon: "JX", href: "/html-to-jsx" },
    { name: "Crontab", icon: "CR", href: "/crontab" },
    { name: "UUID Gen", icon: "ID", href: "/uuid-generator" },
    { name: "Markdown", icon: "MD", href: "/markdown-preview" },
    { name: "README Gen", icon: "RM", href: "/readme-generator" },
    { name: "JSON↔CSV", icon: "JC", href: "/json-to-csv" },
    { name: "Text Diff", icon: "DF", href: "/text-compare" },
    { name: "Password", icon: "PW", href: "/password-generator" },
  ],
  css: [
    { name: "Grid Gen", icon: "GR", href: "/css-grid-generator" },
    { name: "Flexbox", icon: "FX", href: "/flexbox-generator" },
    { name: "Glassmorphism", icon: "GL", href: "/css-glassmorphism" },
    { name: "Animations", icon: "AN", href: "/css-animation-generator" },
    { name: "Text Shadow", icon: "TS", href: "/css-text-shadow" },
    { name: "Box Shadow", icon: "BS", href: "/box-shadow" },
    { name: "Gradient", icon: "GR", href: "/gradient" },
    { name: "Palette", icon: "PA", href: "/color-palette-generator" },
    { name: "Color Conv", icon: "CC", href: "/color-converter" },
    { name: "SVG→CSS", icon: "SV", href: "/svg-to-css" },
  ],
  converters: [
    { name: "Timestamp", icon: "TS", href: "/timestamp-converter" },
    { name: "Base64", icon: "B6", href: "/base64-encoder" },
    { name: "URL", icon: "%", href: "/url-encoder" },
    { name: "Img→B64", icon: "I6", href: "/image-to-base64" },
    { name: "Units", icon: "UN", href: "/unit-converter" },
    { name: "Timezone", icon: "TZ", href: "/timezone-converter" },
    { name: "HTML Min", icon: "HM", href: "/html-minifier" },
    { name: "JS Min", icon: "JS", href: "/js-minifier" },
  ],
  calc: [
    { name: "Scientific", icon: "SC", href: "/scientific-calculator" },
    { name: "Percentage", icon: "%", href: "/percentage-calculator" },
    { name: "Mortgage", icon: "MO", href: "/mortgage-calculator" },
    { name: "Compound", icon: "CI", href: "/compound-interest" },
    { name: "BMI", icon: "BM", href: "/bmi-calculator" },
    { name: "Tip", icon: "TI", href: "/tip-calculator" },
    { name: "Age", icon: "AG", href: "/age-calculator" },
    { name: "GPA", icon: "GP", href: "/gpa-calculator" },
  ],
};

function renderGrid(containerId, items) {
  const grid = document.getElementById(containerId);
  items.forEach((tool) => {
    const a = document.createElement("a");
    a.className = "tool-btn";
    a.href = BASE + tool.href;
    a.target = "_blank";
    a.innerHTML = `<div class="tool-icon">${tool.icon}</div>${tool.name}`;
    grid.appendChild(a);
  });
}

renderGrid("tools-grid", tools.dev);
renderGrid("css-grid", tools.css);
renderGrid("converters-grid", tools.converters);
renderGrid("calc-grid", tools.calc);

// Search
document.getElementById("search").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll(".tool-btn").forEach((btn) => {
    btn.style.display = btn.textContent.toLowerCase().includes(q) ? "" : "none";
  });
});

// Quick tools
const resultBox = document.getElementById("result-box");
const resultEl = document.getElementById("result");

function showResult(text) {
  resultEl.value = text;
  resultBox.classList.add("active");
}

document.getElementById("btn-uuid").addEventListener("click", () => {
  showResult(crypto.randomUUID());
});

document.getElementById("btn-timestamp").addEventListener("click", () => {
  showResult(Math.floor(Date.now() / 1000).toString());
});

document.getElementById("btn-password").addEventListener("click", () => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  const arr = new Uint32Array(20);
  crypto.getRandomValues(arr);
  showResult(Array.from(arr, (n) => chars[n % chars.length]).join(""));
});

document.getElementById("btn-base64e").addEventListener("click", async () => {
  const text = await navigator.clipboard.readText().catch(() => "");
  if (text) showResult(btoa(unescape(encodeURIComponent(text))));
  else showResult("Copy text to clipboard first, then click Base64 Enc");
});

document.getElementById("btn-base64d").addEventListener("click", async () => {
  const text = await navigator.clipboard.readText().catch(() => "");
  try { showResult(decodeURIComponent(escape(atob(text)))); }
  catch { showResult("Invalid base64 in clipboard"); }
});

document.getElementById("copy-btn").addEventListener("click", () => {
  navigator.clipboard.writeText(resultEl.value);
  document.getElementById("copy-btn").textContent = "Copied!";
  setTimeout(() => { document.getElementById("copy-btn").textContent = "Copy"; }, 1500);
});
