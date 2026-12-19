// ✏️ EDIT THIS FILE to change your details, projects and links.

export const profile = {
  name: "Prince Thaddeus",
  role: "Full Stack Developer",
  tagline: "I build websites and apps that look sharp and work properly, from the first screen to the database behind it.",
  email: "princethaddeus589@gmail.com",
  whatsapp: "2348071234520", // 08071234520 in international format (Nigeria +234)
  whatsappDisplay: "0807 123 4520",
  phone: "09066444592",
  phoneLink: "+2349066444592",
  github: "https://github.com/princethaddeus589-code",
  photo: "/prince.jpg",
};

export const skills = [
  { group: "Frontend", items: ["React", "Vite", "JavaScript", "HTML & CSS", "Responsive design"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Authentication", "Payments (Paystack)"] },
  { group: "Data & Cloud", items: ["Firebase Auth", "Firestore", "Cloudinary", "GitHub", "Vercel"] },
];

export const services = [
  { title: "Websites", text: "Business sites, portfolios, landing pages and online stores." },
  { title: "Web apps", text: "Dashboards, marketplaces, streaming and social apps with real accounts." },
  { title: "Mobile-first builds", text: "Interfaces that feel native on a phone and stay clean on a desktop." },
  { title: "Deployment", text: "GitHub and Vercel setup so your product is live and easy to update." },
];

// Replace the "live" and "code" links with your exact ones.
export const projects = [
  {
    name: "Flare",
    kind: "Services & products marketplace",
    text: "People list what they sell or do, customers pay through Paystack, chat with sellers, and leave reviews. Includes an admin dashboard.",
    tags: ["React", "Firebase", "Paystack", "Chat"],
    colors: ["#FF4000", "#7A1D00"],
    live: "",
    code: "https://github.com/princethaddeus589-code",
  },
  {
    name: "Thaddeus Hub",
    kind: "Movie streaming app",
    text: "A Netflix-style app with profiles, a big featured hero, My List, watch and download options, and real movie data from TMDB.",
    tags: ["React", "TMDB API", "Firebase"],
    colors: ["#D81F26", "#2B0509"],
    live: "https://thaddeus-hub-one.vercel.app",
    code: "https://github.com/princethaddeus589-code",
  },
  {
    name: "Grid Duel",
    kind: "Games with an AI opponent",
    text: "Tic-tac-toe with a hard AI, plus chess, ludo and whot. Play offline or challenge friends by username, and every game is saved to your account.",
    tags: ["React", "Game AI", "Firebase"],
    colors: ["#B5502B", "#2A1409"],
    live: "",
    code: "https://github.com/princethaddeus589-code",
  },
  {
    name: "P&V",
    kind: "Couple memories app",
    text: "A private space for two people to keep photos and videos, with Cloudinary storage and Firebase accounts.",
    tags: ["Vite", "Firebase", "Cloudinary"],
    colors: ["#D6457A", "#3A0F24"],
    live: "https://p-v-omega.vercel.app",
    code: "https://github.com/princethaddeus589-code/P-V",
  },
  {
    name: "Portfolia",
    kind: "Portfolio builder",
    text: "Anyone can pick a template and build a portfolio. Express and Firebase handle sign-up, sign-in and saved data.",
    tags: ["React", "Express", "Firebase"],
    colors: ["#5B5BE6", "#12123D"],
    live: "",
    code: "https://github.com/princethaddeus589-code/Backend-connected-",
  },
];
