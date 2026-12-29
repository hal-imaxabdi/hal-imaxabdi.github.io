window.GITHUB = 'https://github.com/hal-imaxabdi/'

window.PROJECTS = [
   {
      slug: 'hookline',
      name: 'Hookline',
      kicker: 'Chrome extension · Phishing & scam detection',
      img: 'hookline-gmail-three-verdicts.webp',
      desc: 'Flags phishing, fake job offers and fake shops in Gmail and on web pages, and explains every warning with one of 47 documented rules. Runs fully in the browser.',
      tags: ['TypeScript', 'React', 'Manifest V3'],
      repo: 'hookline',
      live: 'https://hal-imaxabdi.github.io/hookline/demo/',
      tagline: 'Know why a message looks risky before you click.',
      stats: [['47', 'documented detection rules'], ['98–99%', 'precision on phishing URLs'], ['0', 'bytes sent off the device']],
      problem: 'Scammers go after students and job seekers with fake internships, look-alike login pages and shops that are too good to be true. Most tools either stay silent or block something without saying why. I wanted a tool that flags these scams and explains each warning in plain language, so people learn to spot the next one. It also had to work without sending what they read anywhere.',
      built: [
         'A Manifest V3 Chrome extension in TypeScript and React. It checks Gmail automatically and adds a side panel for links and pages.',
         '47 documented rules for phishing, fake jobs and fake shops. Every warning points to one rule. There is no black-box AI.',
         'All analysis runs in the browser, so nothing a user reads leaves their device.',
         'A no-install web demo with a "Scam X-ray" that highlights the exact words behind each warning.',
      ],
      outcome: [
         { figure: '98–99%', text: 'precision on held-out phishing URLs, with 0.2–0.5% false alarms.' },
         { figure: '82%', text: 'precision on held-out fake job ads, with 0.1% false alarms.' },
         { figure: '24–26%', text: 'of phishing URLs caught. I published that limit too, so "no warning signs" never means safe.' },
      ],
      decision: 'I chose precision over coverage. A warning should almost always be right, and the README publishes the detection rates, misses included.',
   },
   {
      slug: 'dependency-compass',
      name: 'Dependency Compass',
      kicker: 'Vulnerability triage · Web, CLI & GitHub Action',
      img: 'compass-results.webp',
      desc: 'Drop in a lockfile, get a ranked fix list: actively exploited CVEs (CISA KEV) first, then by severity, with one upgrade per package. 208 tests in CI.',
      tags: ['Python', 'FastAPI', 'OSV', 'GitHub Actions'],
      repo: 'Dependency-compass',
      live: 'https://dependency-compass.onrender.com',
      tagline: 'Find which vulnerable dependencies to fix first.',
      stats: [['208', 'tests running in CI'], ['3', 'ways to run: web, CLI, Action'], ['3', 'lockfile formats']],
      problem: 'Dependency scanners return long, flat lists of advisories. Developers can\'t tell which ones are urgent, and packages that couldn\'t be checked are often quietly treated as safe. I set out to turn a lockfile into a short, ranked fix list that puts actively exploited vulnerabilities first and never skips anything in silence.',
      built: [
         'A Python and FastAPI service that reads package-lock.json, requirements.txt and composer.lock and checks every package against OSV.dev.',
         'Ranking that puts the CISA Known Exploited Vulnerabilities catalog first, then severity. For each package it picks one upgrade that fixes every advisory it can.',
         'Three ways to run it: a web app, a CLI with meaningful exit codes, and a GitHub Action that fails the build at a chosen severity.',
         'Every upload and feed is treated as untrusted. Files are scanned in memory and never stored.',
      ],
      outcome: [
         { figure: 'v0.1.0', text: 'released as a live web demo, a pip-installable CLI and a reusable GitHub Action.' },
         { figure: '208', text: 'automated tests run in CI on every change.' },
         { text: 'Anything it couldn\'t check is listed in the report. It is never reported as safe.' },
      ],
      decision: 'Scan the lockfile, not package.json. Only lockfiles pin exact versions, so version ranges are reported as unchecked instead of guessed.',
   },
   {
      slug: 'slotwise',
      name: 'Slotwise',
      kicker: 'Appointment booking platform',
      img: 'slotwise-landing.webp',
      desc: 'Booking software for salons where PostgreSQL itself refuses double bookings via an exclusion constraint. Server-side sessions, CSRF, argon2. 772 tests.',
      tags: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript'],
      repo: 'slotwise',
      live: 'https://slotwise-mocha.vercel.app',
      tagline: 'Fully booked. Never double-booked.',
      stats: [['772', 'automated tests'], ['3', 'roles: client, staff, owner'], ['DB-level', 'double-booking guarantee']],
      problem: 'Barbershops, salons and studios work by appointment. When two clients get the same slot, often because they press Book at the same moment, the shop loses trust. I wanted booking software where a double booking is impossible, not just unlikely, and that is secure by default.',
      built: [
         'The no-overlap rule lives in a PostgreSQL exclusion constraint, so the database itself rejects overlapping appointments, even under simultaneous requests.',
         'A FastAPI backend and a React and TypeScript frontend with client, staff and owner roles.',
         'Free times calculated from opening hours, lunch breaks, closures and existing bookings.',
         'Server-side sessions, CSRF tokens, origin checks, login throttling and argon2 password hashing. It meets WCAG AA contrast and has full keyboard support.',
      ],
      outcome: [
         { figure: '772', text: 'automated tests across backend and frontend.' },
         { text: 'A live demo of a fictional barbershop with a full week of bookings and one-click sign-in for each role.' },
         { text: 'Clients book, reschedule and cancel on their own. Staff handle walk-ins and no-shows from one day view.' },
      ],
      decision: 'I put the rule in the database, not only in application code. That is what makes the guarantee hold when two requests arrive at once.',
   },
   {
      slug: 'billing-engine',
      name: 'Usage Metering & Billing',
      kicker: 'Billing API · FlyRank capstone',
      img: 'billing-success.webp',
      desc: 'Records AI-token usage, enforces quotas and takes payment without ever counting or charging twice: idempotency keys, HMAC-SHA512 signed webhooks.',
      tags: ['FastAPI', 'PostgreSQL', 'Docker', 'Midtrans'],
      repo: 'flyrank-billing-engine',
      tagline: 'Usage-based billing that never counts or charges twice.',
      stats: [['68', 'tests against PostgreSQL'], ['HMAC-SHA512', 'verified webhooks'], ['Integer', 'cents, no rounding drift']],
      problem: 'This was my capstone for the FlyRank Backend Track. A SaaS that charges for AI-token usage loses money or trust if a retried request is counted twice, or a repeated payment webhook upgrades an account twice. My job was the metering, quota and billing backend, including a real payment flow, and it had to stay correct under retries and duplicate events.',
      built: [
         'Exactly-once metering. A unique tenant + idempotency-key constraint means a retried request returns the original result instead of counting again.',
         'Free and Pro quotas, with costs calculated in integer cents, including cached-input and reasoning-token pricing.',
         'Midtrans checkout. Every webhook is verified with an HMAC-SHA512 signature, and each event is processed only once.',
         'A layered design (API, services, repositories). The payment provider sits behind a generic interface, and tenant data stays isolated.',
      ],
      outcome: [
         { figure: '68', text: 'tests against PostgreSQL covering idempotency, quotas, pricing, webhook signatures, duplicates and tenant isolation.' },
         { text: 'Verified end to end against a real Midtrans Sandbox account: checkout, bank transfer, signed webhook, upgrade to Pro. The logs are documented in the repo.' },
      ],
      decision: 'I kept the scope honest: two plans, no invoicing or proration, and no monthly reset yet. All of it is listed in the README as known limitations.',
   },
   {
      slug: 'semis',
      name: 'SEMIS',
      kicker: 'Secure employee management system',
      img: 'semis-dashboard.webp',
      desc: 'An HR system with 10 security controls mapped to the OWASP Top 10: RBAC, AES-256 field encryption, email OTP, rate limiting and an append-only audit log.',
      tags: ['React', 'Node.js', 'MongoDB', 'JWT'],
      repo: 'SEMIS-Secure-Employee-Management-Information-System',
      tagline: 'A full HR platform built security-first.',
      stats: [['10', 'controls mapped to OWASP Top 10'], ['3', 'roles: admin, HR, employee'], ['AES-256', 'field-level encryption']],
      problem: 'HR systems hold some of a company\'s most sensitive data, such as salaries and national IDs, and typical CRUD apps leave the common OWASP Top 10 risks open. I built a complete HR platform for NexCore, a fictional 150-person software firm, where each major risk has a concrete, implemented control instead of a checklist entry.',
      built: [
         'A React, Node.js/Express and MongoDB platform with admin, HR and employee roles and no public sign-up.',
         'An email OTP on every login (hashed, five-minute expiry), bcrypt password hashing, and a forced reset on first login.',
         'A role check on every protected route, and AES-256 encryption on salary and national ID fields before they are stored.',
         'CSRF tokens, input sanitisation, security headers, a lockout after five failed logins and an append-only audit log.',
      ],
      outcome: [
         { figure: '10', text: 'security controls, each mapped to a specific OWASP Top 10 risk.' },
         { text: 'Complete HR workflows: employees, attendance, payroll, leave approvals and audit review.' },
         { text: 'Every critical action is recorded with time, user and IP address.' },
      ],
   },
   {
      slug: 'waf-homelab',
      name: 'WAF Homelab',
      kicker: 'Web application firewall testing',
      img: 'waf-cover.webp',
      desc: 'Put SafeLine WAF in front of DVWA and attacked it from Kali. SQLi and XSS were blocked; command injection was only logged, a gap I documented.',
      tags: ['SafeLine', 'Docker', 'Kali', 'DVWA'],
      repo: 'WAF-HomeLab-SafeLine',
      tagline: 'What a web application firewall really stops, and what it lets through.',
      stats: [['6', 'attack and defence tests'], ['5', 'stopped by the WAF'], ['1', 'gap found and documented']],
      problem: 'I wanted to understand how a web application firewall works as a reverse proxy, and what it catches in practice, beyond what the documentation promises. So I put a deliberately vulnerable app behind SafeLine WAF on an isolated network, attacked it, and documented what was detected, blocked and missed.',
      built: [
         'An isolated VirtualBox NAT network: a Kali attacker, an Ubuntu server running Apache and DVWA, and SafeLine in Docker as a TLS reverse proxy.',
         'Attacks: SQL injection, reflected XSS, command injection and an HTTP flood of 200 rapid requests.',
         'Defences: rate limiting, an IP deny rule and SafeLine\'s authentication gateway in front of the app.',
      ],
      outcome: [
         { figure: '5 of 6', text: 'tests stopped. SQL injection and XSS were blocked, the flood triggered rate limiting and an anti-bot challenge, and the IP rule and the auth gateway both held.' },
         { figure: '1', text: 'real gap: command injection was only logged as "audited", so the payload still ran.' },
         { text: 'A step-by-step build guide, published so the lab can be reproduced.' },
      ],
      decision: 'Detecting an attack and blocking it are separate settings. A WAF only protects what it is configured to stop.',
   },
   {
      slug: 'auditshield',
      name: 'AuditShield',
      kicker: 'Risk & security audit platform',
      img: 'auditshield-dashboard.webp',
      desc: 'Guides an audit through the 51 NIST CSF controls, scores risk by likelihood × impact, and uses a local LLM to explain each finding in plain language.',
      tags: ['Flask', 'SQLite', 'Ollama', 'NIST CSF'],
      repo: 'AI-Assisted-Risk-Assessment-Security-Audit-Platform',
      tagline: 'A NIST CSF 1.1 audit, from asset inventory to final report.',
      stats: [['51', 'NIST CSF controls'], ['11', 'modules in one workflow'], ['Local', 'LLM: data stays on the machine']],
      problem: 'Auditing university IT systems against NIST CSF 1.1 means tracking assets, risks, controls and evidence together, then explaining the findings to people who aren\'t security specialists. I built one platform that walks an auditor through the whole audit and turns technical findings into plain language.',
      built: [
         'A Flask and SQLite app with admin, auditor and auditee roles and 11 modules covering the full audit workflow.',
         'Risk scored as likelihood × impact, for assets rated on confidentiality, integrity and availability, with OWASP and CWE vulnerabilities pre-loaded.',
         'A 51-control NIST CSF checklist with evidence upload and compliance scores per function.',
         'An AI explainer running on a local LLM (Llama 3.2 via Ollama), so vulnerability data never leaves the machine.',
      ],
      outcome: [
         { text: 'One guided workflow from organisation profile to an exported audit report.' },
         { text: 'Findings generated automatically from the audit, each with a plain-language explanation.' },
      ],
   },
]

;(()=>{const P=window.PROJECTS;
P.push(
{name:'Flexity',kicker:'Gym management system',desc:'Member and staff portals for class booking, memberships, progress tracking, notifications and simulated payment records.',tags:['PHP','SQLite','Docker','GitHub Actions'],repo:'Flexity-Gym-Management-System',live:'https://flexity-gym-management-system.onrender.com/',built:['Takes SQLite’s write lock with BEGIN IMMEDIATE before counting seats, so two bookings cannot claim the last place.','Password hashing, role checks, CSRF tokens, prepared statements and output escaping.','Containerised, with GitHub Actions checking PHP syntax and running seven booking-rule tests.']},
{name:'IndoStays',kicker:'Accommodation booking app, three-person university project',desc:'A mobile app for finding and booking accommodation in Indonesia.',tags:['Flutter','Dart','Firebase Auth','Firestore'],repo:'IndoStays-App',built:['Registration, login and user profiles.','Property browsing and detail pages, favourites, booking records and host messaging.']},
{name:'SOC Home Lab',kicker:'Detection engineering',desc:'Windows 10 and Kali Linux telemetry from two virtual machines, forwarded to Elastic.',tags:['Elastic SIEM','Sysmon','auditd','KQL'],repo:'Soc-Homelab',built:['Shipped logs with Winlogbeat and Filebeat.','Simulated reconnaissance and a reverse shell, then wrote custom KQL detections mapped to MITRE ATT&CK.']},
{name:'Splunk BOTS v1',kicker:'Incident investigation',desc:'Web defacement and ransomware attacks in a training dataset of about 33 million events.',tags:['Splunk','SPL','MITRE ATT&CK'],repo:'splunk-bots-v1-investigation',built:['Built timelines and identified indicators of compromise.','Mapped 24 ATT&CK techniques and wrote an incident report with detection ideas.']});
const DESC={
 "Hookline": "A Chrome extension that warns you about phishing emails, fake job offers and fake shops in Gmail and on web pages. Every warning names the rule behind it, and nothing you read leaves your browser.",
 "Dependency Compass": "Upload a lockfile and get a short, ranked list of what to fix. Actively exploited vulnerabilities come first, and anything it could not check is reported instead of being treated as safe.",
 "Slotwise": "Appointment booking for salons and barbershops, with customer, staff and admin roles. The PostgreSQL database itself refuses overlapping bookings, even when requests arrive at the same moment.",
 "Usage Metering & Billing": "A service that records AI token usage, enforces Free and Pro limits and takes payment through Midtrans Sandbox. Retried requests and repeated webhooks are never counted or charged twice.",
 "SEMIS": "A secure HR system for admins, HR staff and employees. It adds email codes at login, encrypts salary and national ID fields, and records sensitive actions in an audit log.",
 "WAF Homelab": "I placed the SafeLine web application firewall in front of a deliberately vulnerable app and attacked it from Kali. SQL injection and XSS were blocked; command injection was only logged.",
 "AuditShield": "A team-built platform for auditing university IT systems against NIST CSF 1.1. It tracks assets and vulnerabilities, scores risk across 51 controls and produces compliance reports.",
 "Flexity": "A gym system where members book classes and track progress, while staff run memberships and records from one dashboard. A database write lock stops two people taking the last seat. Payments are simulated.",
 "IndoStays": "A mobile app for finding places to stay in Indonesia, built by a team of three. Guests browse villas and apartments, save favourites, choose dates, follow booking status and message hosts.",
 "SOC Home Lab": "Two virtual machines, Windows 10 and Kali Linux, sending logs to Elastic SIEM. I ran attacks between them and wrote detection rules that raised alerts on both hosts.",
 "Splunk BOTS v1": "An investigation of a web defacement and a ransomware infection across about 33 million log events, ending in timelines, ATT&CK mappings, detection searches and an incident report."
},IMG={"Flexity": "flexity", "IndoStays": "indostays", "SOC Home Lab": "soc-lab", "Splunk BOTS v1": "splunk-bots"};
P.forEach(p=>{p.desc=DESC[p.name]||p.desc;if(IMG[p.name])p.img=IMG[p.name]+'.webp'});
P.find(p=>p.name==='AuditShield').img='auditshield-login.webp';})();
// Add a certificate: put its picture in assets/img/certs/ and copy one line.
// [name, issuer, picture file name without .webp, date, verify link (optional)]
window.CERTS=[
  ['Google Cybersecurity Professional','Google','google-cybersecurity','Mar 2026','https://coursera.org/verify/professional-cert/RS5HS3738JU9'],
  ['GitHub Foundations (GH-900)','GitHub','github-foundations','Oct 2026'],
  ['Google AI Professional','Google','google-ai','Jun 2026','https://coursera.org/verify/professional-cert/6E9PIWPSLVA3'],
  ['Information Security','freeCodeCamp','freecodecamp-infosec','May 2026','https://freecodecamp.org/certification/hassmium018/information-security-v7'],
  ['Backend AI Engineering Internship','FlyRank AI','flyrank-backend-ai','Sep 2026','https://internship.flyrank.ai/verify'],
  ['AWS Security Fundamentals','Amazon Web Services','aws-security','Sep 2025'],
  ['Cybersecurity Bootcamp','TechCrush','techcrush','Jun 2026'],
  ['Pre Security Learning Path','TryHackMe','tryhackme-presecurity','Feb 2026'],
  ['Cybersecurity Job Simulation','Forage','forage-cyber','Jan 2026']
];

// Plain-language text shown when a project is opened: [what it is, why it matters]
window.SIMPLE={
"Hookline":["Warns you when an email, job offer or online shop looks like a scam, and tells you why.","Everything is checked on your own computer, so what you read stays private."],
"Dependency Compass":["Apps are built partly from other people’s code, and some of it has known weak spots. This tool tells you which ones to fix first.","If it can’t check something, it says so instead of calling it safe."],
"Slotwise":["A booking app for barbershops and salons.","Two people can’t get the same time slot, even if they press Book at the same moment."],
"Usage Metering & Billing":["Keeps count of how much of an AI service each customer uses, and works out what they owe.","A customer is never charged twice for the same thing. Payments run in test mode."],
"SEMIS":["A staff records system for a made-up company.","Private details like salary are scrambled, logging in needs an emailed code, and important actions are recorded."],
"WAF Homelab":["I put a protective filter (a firewall) in front of a deliberately weak website, then attacked it.","It blocked some attacks but only recorded another. I wrote down that gap."],
"AuditShield":["Helps a team check how secure a university’s computer systems are, and produces the report.","An AI that runs on the same computer explains the problems in everyday words."],
"Flexity":["A gym website where members book classes and staff manage memberships.","The last seat in a class can’t be taken twice. Payments are pretend."],
"IndoStays":["A phone app for finding places to stay in Indonesia, built by a team of three.","Guests can save places, pick dates and message the host."],
"SOC Home Lab":["A small practice network where I attacked a computer and watched for the warning signs.","I wrote the rules that raise the alarm when an attack happens."],
"Splunk BOTS v1":["I investigated a hacked website and files locked for ransom, using practice data.","I worked out what happened, in what order, and wrote the report."]
};