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
  // About page text, one string per paragraph. Empty for now.
  about: [],

  email: "oliverfchandler@icloud.com",

  // Social links for the Contact page, for example:
  // { label: "Instagram", url: "https://www.instagram.com/yourname" },
  // { label: "LinkedIn",  url: "https://www.linkedin.com/in/yourname" },
  socials: [],

  // Where the contact form sends messages. Create a free form at
  // https://formspree.io and paste its endpoint here,
  // e.g. "https://formspree.io/f/abcdwxyz".
  // While this is empty, the form opens the visitor's email app instead
  // (as long as `email` above is filled in).
  formEndpoint: ""
};
