/*
 * SITE SETTINGS
 * Anything left empty ("") shows up on the site as a red "markup" note,
 * so you can see at a glance what still needs filling in.
 */

window.SITE = {
  name: "Oliver Chandler",
  affiliation: "MSci Architecture, Bartlett School of Architecture, UCL",

  // One line shown at the top of the homepage.
  intro: "",

  // Public email shown on the Contact page.
  // About page: an introduction (one string per paragraph), then
  // Education and Work experience lists.
  about: [
    "Hi, I’m Oliver, a fourth-year MSci Architecture student at the Bartlett School of Architecture, UCL, currently completing my ARB/RIBA Parts 1 & 2 as part of my course."
  ],

  education: [
    { title: "MSci Architecture", place: "Bartlett School of Architecture, UCL", detail: ["ARB/RIBA Parts 1 & 2", "Currently completing year 4 of 5"] },
    { title: "A-Levels", place: "", detail: ["Photography (A*)", "Fine Art (A)", "Government and Politics (A)"] }
  ],

  experience: [
    { title: "Bartlett Summer Show Build", place: "Bartlett School of Architecture, UCL", detail: ["2023 – present"], text: "Each year I work with my studio to build our part of the Bartlett Summer Show.", url: "https://summer2026.bartlettarchucl.com/msci-studio3c-days-of-being-wild/year3-oliver-chandler", linkText: "My page in the Summer Show 2026 online" },
    { title: "Freelance Book Cover Designer", place: "", text: "I have published five book cover designs for Routledge, Edinburgh University Press and University of Westminster Press." },
    { title: "Assistant Photographer", place: "Fast2Foto", text: "Before starting my degree, I worked with a wide range of clients, from individual headshots to large corporate events, which taught me teamwork and communication." }
  ],

  email: "oliverfchandler@icloud.com",

  // Social links for the Contact page, for example:
  // { label: "Instagram", url: "https://www.instagram.com/yourname" },
  // { label: "LinkedIn",  url: "https://www.linkedin.com/in/yourname" },
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/oliverc.studio/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/oliver-chandler-455479320/" }
  ],

  // Where the contact form sends messages. Create a free form at
  // https://formspree.io and paste its endpoint here,
  // e.g. "https://formspree.io/f/abcdwxyz".
  // While this is empty, the form opens the visitor's email app instead
  // (as long as `email` above is filled in).
  formEndpoint: ""
};
