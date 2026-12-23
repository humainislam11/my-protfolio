export const PROJECTS = [
  {
    slug: "bilal-zone",
    title: "Bilal Zone",
    image: "https://i.ibb.co.com/BVmdQd4T/image.png",
    shortDescription:
      "Full-stack e-commerce web application with product browsing, auth flow, and custom domain routing.",
    description:
      "Bilal Zone is a responsive e-commerce platform built with a React and Tailwind CSS frontend, Firebase authentication, and MongoDB-backed product data, deployed with custom domain and Cloudflare DNS setup.",
    techStack: [
      "React.js",
      "Tailwind CSS",
      "Firebase Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudflare DNS",
    ],
    liveUrl: "https://bilalzone.com",
    clientRepoUrl: "https://github.com/humainislam11/bilal-zone.git",
    challenges:
      "Aligning custom domain DNS records with hosting SSL/TLS and keeping cart and session state consistent across reloads.",
    futurePlans: [
      "Add server-side pagination, order tracking timelines, and role-based inventory analytics.",
      "Introduce optimistic UI updates and automated end-to-end checkout tests.",
    ],
  },
 {
    
    slug: "eventhive",
    title: "EventHive",
    image: "https://i.ibb.co.com/fYTs092z/download.png",
    shortDescription:
      "Modular event & ticket booking backend API built with Express 5, TypeScript, and PostgreSQL featuring JWT auth, RBAC, and atomic seat inventory.",
    description:
      "EventHive is a scalable, layered backend platform for community events and ticket reservations. It supports attendee and organizer roles, search filtering, dynamic seat-count recalculation, automatic price calculation, and booking cancellations using native PostgreSQL parameterized queries without any ORM.",
    techStack: [
      "Node.js",
      "Express 5",
      "TypeScript",
      "PostgreSQL",
      "pg (Raw SQL)",
      "JWT",
      "bcrypt",
      "Zod",
    ],
    liveUrl: "https://b8-assignment-2.vercel.app/",
    clientRepoUrl: "https://github.com/humainislam11/B8-Assaignment-2.git",
    challenges:
      "Preventing overbooking and seat-count mismatches during concurrent ticket bookings and cancellations, while keeping dynamic event updates safe with parameterized raw SQL queries.",
    futurePlans: [
      "Add a React/Next.js frontend dashboard for browsing events and managing organizer bookings.",
      "Integrate payment gateway webhooks, automated email tickets, and rate limiting.",
    ],
  }
];