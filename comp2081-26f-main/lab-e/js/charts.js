
// Get the percentage from the text
const percentText = document.querySelector("text").textContent;

// Get the root CSS rule
const rootRule = document.styleSheets[0].cssRules[0];

// Update the active bar width
rootRule.style.setProperty("--bar-width", percentText);
