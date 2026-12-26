const $ = id => document.getElementById(id);
const skills = {
  Linux: "RHEL,CentOS,Ubuntu Server,Users and groups,File permissions,Sudo,LVM,Filesystems,Package management",
  Automation: "Bash,Shell scripting,Python,Cron jobs",
  Networking: "TCP/IP,DNS,SSH,SFTP,Nginx,Apache,VPC,Load balancing",
  Cloud: "EC2,S3,IAM,Lambda,ALB,CloudWatch,Rekognition,Docker,CI/CD",
  "Monitoring and security": "CPU, memory and disk monitoring,Process management,Log analysis,Security patching,Git,GitHub"
};
const arch = {
  "Load balancer": "An ALB spreads traffic across two EC2 instances and fails over using health checks.",
  "Flask on EC2": "The app runs in two Availability Zones and shows which instance is serving you.",
  "S3": "Private buckets hold the images, shared through pre-signed URLs.",
  "Lambda": "Python and Pillow compress uploads, taking a 2.42 MB image to 247 KB (about 90% smaller).",
  "Rekognition": "Analyses the images.",
  "IAM and CloudWatch": "Least-privilege roles control access, and CloudWatch handles monitoring."
};
function tabs(box, data, render) {
  Object.keys(data).forEach(k => {
    const b = document.createElement("button");
    b.textContent = k;
    b.onclick = () => { [...box.children].forEach(x => x.setAttribute("aria-pressed", x === b)); render(data[k]); };
    box.append(b);
  });
  box.firstChild.click();
}
// split on commas not followed by a space
tabs($("skillTabs"), skills, v => $("skillList").innerHTML = v.split(/,(?! )/).map(s => `<span>${s}</span>`).join(""));
tabs($("arch"), arch, v => $("archText").textContent = v);

const answers = {
  whoami: "Raj Kumar Pal, Linux System Administrator, Mumbai",
  skills: "RHEL, Ubuntu, Bash, Python, Nginx, Apache, AWS, Docker",
  experience: "Capgemini (Oct 2023 to now)\n9Envoy Technologies (May to Oct 2023)",
  education: "B.Tech in IT, CSVTU Bhilai, CGPA 7.4/10",
  certifications: "AWS Certified Cloud Practitioner\nMicrosoft Intro to Computers and OS and Security",
  projects: "Highly available image compression app on AWS",
  contact: "rpal8882@gmail.com",
  help: "whoami, skills, experience, education, projects, certifications, contact, clear"
};
function run(c) {
  c = c.trim().toLowerCase();
  if (!c) return;
  if (c === "clear") return $("out").textContent = "";
  $("out").textContent += `\n$ ${c}\n${Object.hasOwn(answers, c) ? answers[c] : "command not found. Try help"}\n`;
  $("out").scrollTop = $("out").scrollHeight;
  past.push(c); pos = past.length;
  const t = $(c);
  if (t && t.tagName === "SECTION") setTimeout(() => t.scrollIntoView(), 700);
}
Object.keys(answers).forEach(c => {
  const b = document.createElement("button");
  b.textContent = c;
  b.onclick = () => run(c);
  $("cmds").append(b);
});
const past = []; let pos = 0;
$("cmd").onkeydown = e => {
  const i = e.target;
  if (e.key === "Enter") { run(i.value); i.value = ""; }
  if (e.key === "ArrowUp" && pos > 0) { e.preventDefault(); i.value = past[--pos]; }
  if (e.key === "Tab" && i.value) {
    const m = Object.keys(answers).find(k => k.startsWith(i.value.toLowerCase()));
    if (m && m !== i.value) { e.preventDefault(); i.value = m; }
  }
};
const roles = ["I manage Linux servers.", "I automate tasks with Bash.", "I troubleshoot and patch systems.", "I deploy apps on AWS."];
if (matchMedia("(prefers-reduced-motion: reduce)").matches) $("typed").textContent = roles[0];
else {
  let r = 0, n = 0;
  (function type() {
    $("typed").textContent = roles[r].slice(0, ++n);
    let wait = 60;
    if (n === roles[r].length) { wait = 1800; n = 0; r = (r + 1) % roles.length; }
    setTimeout(type, wait);
  })();
}
const spy = new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + x.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section").forEach(x => spy.observe(x));
$("copy").onclick = async e => {
  try { await navigator.clipboard.writeText("rpal8882@gmail.com"); e.target.textContent = "Email copied"; }
  catch { e.target.textContent = "Select the address to copy"; }
};

