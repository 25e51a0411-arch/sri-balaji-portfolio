import { has } from "../lib/assets";

export const siteConfig = {
  name: "Sri Balaji Chekka",
  role: "B.Tech ECE Student",

  email: "chekkabalaji999@gmail.com",
  // Replace with your real profile links.
  linkedin: "https://www.linkedin.com/in/sri-balaji-chekka-37968037b/",
  github: "https://github.com/25e51a0411-arch",
  // Optional: add your Instagram URL and its icon appears. Blank hides it.
  instagram: "",
  college: "HITAM",

  // Replace with your real resume PDF when ready.
  // Add public/Sri_Balaji_Chekka_Resume.pdf and rebuild; it replaces the TXT automatically.
  resumeUrl: has("/Sri_Balaji_Chekka_Resume.pdf") ? "/Sri_Balaji_Chekka_Resume.pdf" : "/Sri_Balaji_Chekka_Resume.txt",

  // Put a photo in /public and set e.g. "/me.jpg". Blank shows your initials.
  photoUrl: "/images/profile.jpg",

  // Optional:
  // Create a Formspree form and paste the endpoint here.
  // If blank, the contact form opens an email draft using mailto.
  formspreeEndpoint: "",
};

export const navItems = [
  { id: "home", label: "home" },
  { id: "about", label: "about" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "experience" },
  { id: "achievements", label: "achievements" },
  { id: "contact", label: "contact" },
];
