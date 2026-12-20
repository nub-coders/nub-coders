import type { Project } from "./types";

export const projects: Project[] = [
  {
    idx: "001",
    name: "App Orbit",
    status: "In Development",
    summary: "Self-hosted Node.js hosting without cluster sprawl.",
    desc: "A hosting platform in development for teams that want to run Node.js apps on a single Linux server.",
    highlights: [
      "Single-binary Go control plane paired with embedded SQLite state — no external broker or database cluster required.",
      "Isolated Node.js process supervision, zero-downtime restarts, and clean per-app environment configuration.",
      "Built for predictable resource usage, straightforward backups, and full server ownership on standard Linux VMs.",
    ],
    specs: [
      { label: "Deployment", value: "Single Linux host" },
      { label: "Control Plane", value: "Go + SQLite" },
      { label: "Target Runtime", value: "Node.js services" },
    ],
    tags: ["Go", "Node.js", "Linux", "SQLite"],
    signature: "terminal",
  },
  {
    idx: "002",
    name: "Postnuva",
    status: "Live Product",
    summary: "Custom-domain team email and transactional API in one stack.",
    desc: "Create team mailboxes on your own domain. Read mail in your browser or email client, and send messages from your apps through the API.",
    highlights: [
      "Full custom-domain mailbox management with standard IMAP, POP3, and SMTP access across desktop, mobile, and webmail.",
      "Developer-friendly REST API for transactional application email alongside everyday team inboxes.",
      "Self-contained mail infrastructure with automated domain provisioning, TLS encryption, and deliverability controls.",
    ],
    specs: [
      { label: "Protocols", value: "SMTP · IMAP · POP3" },
      { label: "App Delivery", value: "REST API" },
      { label: "Access", value: "Webmail + standard clients" },
    ],
    tags: ["SMTP", "IMAP", "POP3", "REST API"],
    liveUrl: "https://postnuva.com",
    signature: "mail",
  },
];
