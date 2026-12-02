// All copy on the site lives here. Facts come from purpleocean.us and
// edqio.com; nothing here is a statistic, client or testimonial.

export const company = {
  name: "Purple Ocean FZE",
  tagline: "Making It Work",
  email: "a.yusuf@purpleocean.us",
  region: "United Arab Emirates",
};

export const nav = [
  { name: "What we build", link: "#build" },
  { name: "Edqio", link: "#edqio" },
  { name: "Network", link: "#network" },
  { name: "Leadership", link: "#leadership" },
];

export const audiences = [
  "ministries",
  "enterprises",
  "school groups",
  "trade partners",
];

export type Service = {
  id: string;
  short: string;
  title: string;
  audience: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "erp",
    short: "ERP systems",
    title: "ERP that fits how you already run",
    audience: "For businesses",
    description:
      "We implement and extend ERP systems for finance, procurement, inventory and HR, then stay on to support the people who use them every day.",
    points: ["Finance and procurement", "Inventory and warehousing", "HR and payroll", "Reporting your board reads"],
  },
  {
    id: "egov",
    short: "E-Government",
    title: "E-Government services citizens can finish",
    audience: "For ministries and agencies",
    description:
      "Digital public services with the controls government needs: role-based access, approvals that take two people, and an audit trail nobody can edit.",
    points: ["Citizen-facing portals", "Licensing and permits", "Case and records management", "Two-person approvals and audit"],
  },
  {
    id: "custom",
    short: "Custom software",
    title: "Custom solutions for the work nothing off the shelf covers",
    audience: "For any organisation",
    description:
      "When a package would bend your process out of shape, we design and build the system around it, from the first workshop to the system your staff use every day.",
    points: ["Discovery and process mapping", "Web and mobile applications", "Integrations with existing systems", "Hosting and support"],
  },
  {
    id: "trade",
    short: "Sourcing and logistics",
    title: "Sourcing and logistics, East to West",
    audience: "For importers and trade partners",
    description:
      "Through an extensive network of suppliers we source quality goods from all over the world and move them efficiently, with our UAE office handling the details.",
    points: ["Product sourcing worldwide", "Supplier vetting", "Shipping and logistics coordination", "A UAE base to scale from"],
  },
];

export const edqio = {
  url: "https://www.edqio.com",
  headline: "The smarter way to run a school.",
  summary:
    "Edqio is school management software for single campuses and school groups: admissions, timetables, attendance, fees, report cards and the school bus in one system. Built for how East African schools actually work.",
  credit:
    "Edqio is a product of Daad Consulting, developed in collaboration with Purple Ocean FZE.",
  features: [
    { title: "Guided school setup", body: "Session, grades, subjects, curriculum and teachers, set up in order." },
    { title: "Fees parents can read", body: "What is owed, paid and pending, on one screen." },
    { title: "Live bus tracking", body: "Parents follow the bus their child is on." },
    { title: "Verifiable report cards", body: "Every report card carries a QR code anyone can check." },
    { title: "Two-person approvals", body: "Waivers and deletions need one to request and another to approve." },
    { title: "One login per family", body: "Every child's fees, attendance and results together." },
  ],
};

export const routes = [
  { from: { lat: 25.2, lng: 55.27, label: "UAE" }, to: { lat: 31.23, lng: 121.47, label: "Shanghai" } },
  { from: { lat: 25.2, lng: 55.27, label: "UAE" }, to: { lat: 19.07, lng: 72.88, label: "Mumbai" } },
  { from: { lat: 25.2, lng: 55.27, label: "UAE" }, to: { lat: -1.29, lng: 36.82, label: "Nairobi" } },
  { from: { lat: 25.2, lng: 55.27, label: "UAE" }, to: { lat: 2.05, lng: 45.32, label: "Mogadishu" } },
  { from: { lat: 25.2, lng: 55.27, label: "UAE" }, to: { lat: 41.01, lng: 28.98, label: "Istanbul" } },
  { from: { lat: 25.2, lng: 55.27, label: "UAE" }, to: { lat: 51.51, lng: -0.13, label: "London" } },
  { from: { lat: 25.2, lng: 55.27, label: "UAE" }, to: { lat: 40.71, lng: -74.0, label: "New York" } },
];

export const founder = {
  name: "A. Yusuf",
  role: "Founder",
  bio: "A. Yusuf founded Purple Ocean FZE to connect East and West through technology and trade: building the systems governments and businesses run on, and the supply lines that keep goods moving.",
  email: "a.yusuf@purpleocean.us",
};
