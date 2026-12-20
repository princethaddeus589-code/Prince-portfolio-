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
  photo: "/prince.jpg",
};

export const skills = [
  { group: "Frontend", items: ["React", "Vite", "JavaScript", "HTML & CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Paystack"] },
  { group: "Cloud", items: ["Firebase", "Cloudinary", "GitHub", "Vercel"] },
];

// "link" is where the card opens. Put your live site, or the GitHub repo.
export const projects = [
  {
    name: "Flare",
    kind: "Services & products marketplace",
    text: "Sellers list what they sell or do, customers pay with Paystack, chat and leave reviews. Includes an admin dashboard.",
    tags: ["React", "Firebase", "Paystack"],
    colors: ["#8A3A1F", "#2A130B"],
    link: "https://github.com/princethaddeus589-code",
  },
  {
    name: "Thaddeus Hub",
    kind: "Movie streaming app",
    text: "A Netflix-style app with profiles, a featured hero, My List and real movie data from TMDB.",
    tags: ["React", "TMDB", "Firebase"],
    colors: ["#6B1D22", "#1E0A0C"],
    link: "https://thaddeus-hub-one.vercel.app",
  },
  {
    name: "Grid Duel",
    kind: "Games with an AI opponent",
    text: "Tic-tac-toe with a hard AI, plus chess, ludo and whot. Play offline or challenge friends by username.",
    tags: ["React", "Game AI", "Firebase"],
    colors: ["#7A4A2E", "#22160D"],
    link: "https://github.com/princethaddeus589-code",
  },
  {
    name: "P&V",
    kind: "Couple memories app",
    text: "A private space for two people to keep photos and videos, with Cloudinary storage and Firebase accounts.",
    tags: ["Vite", "Firebase", "Cloudinary"],
    colors: ["#7C3453", "#26101B"],
    link: "https://p-v-omega.vercel.app",
  },
  {
    name: "Portfolia",
    kind: "Portfolio builder",
    text: "Anyone can pick a template and build a portfolio. Express and Firebase handle sign-up, sign-in and saved data.",
    tags: ["React", "Express", "Firebase"],
    colors: ["#3F4378", "#14152B"],
    link: "https://github.com/princethaddeus589-code/Backend-connected-",
  },
];
