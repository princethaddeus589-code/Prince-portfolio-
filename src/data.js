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
  about:
    "I'm a full stack developer who builds websites and apps of every kind. I care about how a product looks on a phone and whether every button does its job, so accounts, payments, uploads and chat are built for real use, not as demos.",
};

export const skills = [
  { group: "Frontend", items: ["React", "Vite", "JavaScript", "HTML & CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Paystack"] },
  { group: "Cloud", items: ["Firebase", "Cloudinary", "GitHub", "Vercel"] },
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
    name: "Thaddeus Hub",
    kind: "Movie streaming app",
    text: "A Netflix-style app with profiles, a featured hero, My List and real movie data from TMDB.",
    tags: ["React", "TMDB", "Firebase"],
    colors: ["#C2202A", "#1E0A0C"],
    image: "",
    link: "https://thaddeus-hub-one.vercel.app",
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
    name: "P&V",
    kind: "Couple memories app",
    text: "A private space for two people to keep photos and videos, with Face ID lock, Cloudinary storage and Firebase accounts.",
    tags: ["Vite", "Firebase", "Cloudinary"],
    colors: ["#B4456F", "#26101B"],
    image: "/pv.jpg",
    link: "https://p-v-omega.vercel.app",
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
  {
    name: "T base",
    kind: "Music streaming app",
    text: "A Spotify-style app to stream and download music across all genres, with accounts and a backend.",
    tags: ["React", "Firebase", "Node.js"],
    colors: ["#33415F", "#0B1020"],
    image: "",
    link: "https://github.com/princethaddeus589-code",
  },
];
