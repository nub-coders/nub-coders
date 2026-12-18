import type { Project } from "./types";

export const projects: Project[] = [
  {
    idx: "001",
    name: "App Orbit",
    desc: "A hosting platform in development for teams that want to run Node.js apps on a single Linux server.",
    tags: ["Go", "Node.js", "Linux", "SQLite"],
    signature: "terminal",
  },
  {
    idx: "002",
    name: "Postnuva",
    desc: "Create team mailboxes on your own domain. Read mail in your browser or email client, and send messages from your apps through the API.",
    tags: ["SMTP", "IMAP", "POP3", "REST API"],
    liveUrl: "https://postnuva.com",
    signature: "mail",
  },
];
