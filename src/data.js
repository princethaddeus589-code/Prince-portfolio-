// Edit your details, skills and projects here.

export const profile = {
  name: "Prince Thaddeus",
  email: "princethaddeus589@gmail.com",
  whatsapp: "2348071234520", // 08071234520 in international format (+234)
  whatsappDisplay: "0807 123 4520",
  phone: "09066444592",
  phoneLink: "+2349066444592",
  github: "https://github.com/princethaddeus589-code",
  githubLabel: "princethaddeus589-code",
  cutout: "/prince-cutout.webp",
  about: [
    "I'm Prince Thaddeus, a full stack developer who turns ideas into fast, polished products that are live on the internet, not stuck in a design file.",
    "From a services marketplace with Paystack payments and an admin dashboard, to an AI portfolio builder and a game platform with a hard AI opponent, I own the whole journey: interface, API, database, payments and deployment.",
    "Working with me means one person who ships. Clear communication, mobile-first interfaces that feel right in the hand, and clean, secure code that is ready to grow with your business.",
  ],
  highlights: [
    ["Turn ideas into products.", "From a rough thought to a live, working app."],
    ["Built for real use.", "Accounts, payments, uploads and chat. No demos."],
  ],
};

export const skills = [
  { group: "Frontend", items: [
    { name: "React", icon: "react" },
    { name: "Vite", icon: "vite" },
    { name: "JavaScript", icon: "javascript" },
    { name: "HTML & CSS", icon: "html5" },
  ]},
  { group: "Backend", items: [
    { name: "Node.js", icon: "nodedotjs" },
    { name: "Express", icon: "express" },
    { name: "REST APIs", icon: "" },
    { name: "Paystack", icon: "paystack" },
  ]},
  { group: "Cloud", items: [
    { name: "Firebase", icon: "firebase" },
    { name: "Cloudinary", icon: "cloudinary" },
    { name: "GitHub", icon: "github" },
    { name: "Vercel", icon: "vercel" },
  ]},
];

// image: file inside the "public" folder ("" shows a colour panel instead)
// link: where the card opens (live site or GitHub repo)
export const projects = [
  {
    name: "Flare",
    kind: "Services & products marketplace",
    text: "Sellers list what they sell or do, customers pay with Paystack, chat and leave reviews. Includes an admin dashboard.",
    tags: ["React", "Firebase", "Paystack"],
    colors: ["#FF4A1C", "#4A1200"],
    image: "/flare.jpg",
    link: "https://github.com/princethaddeus589-code",
  },
  {
    name: "Grid Duel",
    kind: "Games with an AI opponent",
    text: "Tic-tac-toe with a hard AI, plus chess, ludo and whot. Play offline or challenge friends by username.",
    tags: ["React", "Game AI", "Firebase"],
    colors: ["#F28A1C", "#4A2406"],
    image: "/gridduel.jpg",
    link: "https://github.com/princethaddeus589-code",
  },
  {
    name: "Portfolia",
    kind: "AI portfolio builder",
    text: "Pick a template, let AI write your bio and projects, and share a live website in minutes. Built for everyone.",
    tags: ["React", "Express", "Firebase"],
    colors: ["#7DB015", "#14152B"],
    image: "/portfolia.jpg",
    link: "https://github.com/princethaddeus589-code/Backend-connected-",
  },
];
