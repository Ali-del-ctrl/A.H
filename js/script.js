/* ===== EmailJS configuration =====
   Create a free account at emailjs.com, then paste your values below.
   While they still contain "YOUR_", the form will NOT claim to send anything. */
const EMAILJS = { publicKey: "YOUR_PUBLIC_KEY", serviceId: "YOUR_SERVICE_ID", templateId: "YOUR_TEMPLATE_ID" };

/* ===== Content data (rendered into the Skills and Learning sections) ===== */
const SKILLS = [
  ["fa-code","Programming",["Python","SQL","Object-Oriented Programming (OOP)","Functions","File Handling","CSV & JSON","Error Handling","Python Modules"]],
  ["fa-database","Databases",["PostgreSQL","MongoDB","SQL Databases","NoSQL Databases"]],
  ["fa-chart-simple","Python Libraries",["NumPy","Pandas","Matplotlib","Seaborn"]],
  ["fa-diagram-project","Data Engineering",["ETL","ELT","Data Pipelines","Data Ingestion","Data Processing","Data Cleaning","Apache Airflow","Apache Kafka","Shell Scripting"]],
  ["fa-server","Big Data Technologies",["Apache Spark","PySpark","Hadoop"]],
  ["fa-chart-pie","Data Visualization & Applications",["Streamlit","Data Visualization","Interactive Data Applications"]],
  ["fa-table","SQL Skills",["SELECT","WHERE","ORDER BY","JOIN","CROSS JOIN","GROUP BY","Aggregate Functions","Primary Keys","Foreign Keys","Constraints","Triggers","Auto Increment","Database Backup & Import"]],
  ["fa-warehouse","Data Concepts",["OLTP","OLAP","Database Architecture","Data Warehousing","Data Modeling","Fact Tables","Dimension Tables","Star Schema"]],
  ["fa-terminal","Operating Systems",["Linux Fundamentals","Shell Commands"]],
  ["fa-lightbulb","Analytical & Problem-Solving",["Data Analysis","Analytical Thinking","Problem Solving","Data Interpretation","Critical Thinking"]]
];
const LEARNED = [
  ["fa-laptop-code","Programming Fundamentals",["Python Fundamentals","Functions","OOP","File Handling","Error Handling","CSV & JSON"]],
  ["fa-database","Database Systems",["Relational Databases","SQL","PostgreSQL","MongoDB","Database Design"]],
  ["fa-diagram-project","Data Engineering Fundamentals",["ETL & ELT","Data Ingestion","Data Pipelines","Data Cleaning","Data Processing"]],
  ["fa-warehouse","Data Warehousing",["OLTP & OLAP","Data Warehousing","Data Modeling","Fact Tables","Dimension Tables","Star Schema"]],
  ["fa-server","Big Data",["Apache Spark","PySpark","Hadoop","Apache Kafka"]],
  ["fa-gears","Workflow Orchestration",["Apache Airflow","Shell Scripting","Linux Fundamentals"]]
];
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function render() {
  $("#skillGrid").innerHTML = SKILLS.map(([ic, t, tags]) => `
    <article class="card group reveal"><h3><i class="fa-solid ${ic}"></i>${t}</h3>
    <ul class="tags">${tags.map((x, i) => `<li class="tag" style="--i:${i}">${x}</li>`).join("")}</ul></article>`).join("");
  $("#learnGrid").innerHTML = LEARNED.map(([ic, t, items]) => `
    <article class="card learn reveal"><h3 style="display:flex;gap:12px;align-items:center"><span class="ic"><i class="fa-solid ${ic}"></i></span>${t}</h3>
    <ul>${items.map(x => `<li>${x}</li>`).join("")}</ul></article>`).join("");
}

/* Toast helper */
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 3200); }

/* Theme toggle (dark default, saved when storage is available) */
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  $("#theme i").className = mode === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
  try { localStorage.setItem("theme", mode); } catch (e) {}
}
function initTheme() {
  let saved = "dark"; try { saved = localStorage.getItem("theme") || "dark"; } catch (e) {}
  setTheme(saved);
  $("#theme").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
}

/* Mobile menu */
function initMenu() {
  const menu = $("#menu"), btn = $("#burger");
  const close = () => { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", menu.classList.toggle("open")));
  $$("a", menu).forEach(a => a.addEventListener("click", close));
}

/* Typing animation */
function initTyping() {
  const words = ["Aspiring Data Engineer", "Python Developer", "Data Enthusiast"], el = $("#typed");
  if (reduceMotion) { el.textContent = words[0]; return; }
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 80);
  })();
}

/* Scroll reveal + active nav + back-to-top */
function initScroll() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
  const links = $$("#menu a"), secs = links.map(a => $(a.getAttribute("href")));
  const top = $("#top");
  const onScroll = () => {
    const y = scrollY + 120;
    let idx = 0; secs.forEach((s, i) => { if (s.offsetTop <= y) idx = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === idx));
    top.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
}

/* Live Demo buttons: disabled until a real URL is set in data-url */
function initDemos() {
  $$(".js-demo").forEach(b => {
    const url = b.dataset.url;
    if (url) { b.href = url; b.target = "_blank"; b.rel = "noopener"; return; }
    b.setAttribute("aria-disabled", "true"); b.title = "Live demo link not added yet";
    b.addEventListener("click", e => { e.preventDefault(); toast("Live demo link has not been added yet."); });
  });
}

/* Contact form: validation, EmailJS, mailto fallback */
function initForm() {
  const form = $("#form"), status = $("#status"), mailto = $("#mailto");
  const configured = !Object.values(EMAILJS).some(v => v.startsWith("YOUR_"));
  if (configured) emailjs.init({ publicKey: EMAILJS.publicKey });
  const say = (m, ok) => { status.textContent = m; status.className = "status " + (ok ? "ok" : "err"); };
  const buildMailto = () => {
    const d = new FormData(form);
    const body = `${d.get("message") || ""}\n\nFrom: ${d.get("from_name") || ""} (${d.get("reply_to") || ""})`;
    mailto.href = `mailto:ahmed.hany.elsayed7@gmail.com?subject=${encodeURIComponent(d.get("subject") || "Portfolio contact")}&body=${encodeURIComponent(body)}`;
  };
  form.addEventListener("input", e => { e.target.classList.remove("invalid"); buildMailto(); });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const bad = $$("input,textarea", form).filter(f => !f.value.trim() || !f.checkValidity());
    $$("input,textarea", form).forEach(f => f.classList.toggle("invalid", bad.includes(f)));
    if (bad.length) { bad[0].focus(); return say("Please fill in every field correctly (valid email, message of at least 10 characters).", false); }
    if (!configured) { buildMailto(); return say("Email sending is not configured yet, so nothing was sent. Use the “send it from your email app” link below.", false); }
    const btn = $("button", form); btn.disabled = true; say("Sending…", true);
    try {
      await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form);
      say("Message sent. Thank you, I’ll get back to you soon.", true); form.reset();
    } catch (err) { say("Sorry, the message could not be sent. Please try the email link below.", false); }
    btn.disabled = false;
  });
  buildMailto();
}

/* Subtle data-stream background: falling binary columns, paused when tab hidden */
function initBackground() {
  if (reduceMotion) return;
  const cv = $("#bg"), ctx = cv.getContext("2d"); let cols, drops;
  const size = () => { cv.width = innerWidth; cv.height = innerHeight; cols = Math.floor(cv.width / 28); drops = Array.from({ length: cols }, () => Math.random() * cv.height / 18); };
  size(); addEventListener("resize", size);
  setInterval(() => {
    if (document.hidden) return;
    const light = document.documentElement.dataset.theme === "light";
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.font = "14px monospace"; ctx.fillStyle = light ? "rgba(0,137,199,.25)" : "rgba(0,180,255,.28)";
    drops.forEach((d, i) => { ctx.fillText(Math.random() > .5 ? "1" : "0", i * 28, d * 18); drops[i] = d * 18 > cv.height && Math.random() > .975 ? 0 : d + .35; });
  }, 90);
}

document.addEventListener("DOMContentLoaded", () => {
  render(); initTheme(); initMenu(); initTyping(); initDemos(); initForm(); initScroll(); initBackground();
});
