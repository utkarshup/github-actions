// Wait until the HTML has loaded before touching any elements.
document.addEventListener("DOMContentLoaded", () => {
  const title = document.getElementById("title");
  const button = document.getElementById("changeText");

  // Stop early (with a console hint) if the expected elements are missing.
  if (!title || !button) {
    console.error("script.js: #title or #changeText element not found.");
    return;
  }

  const originalText = title.textContent;
  const newText = "You clicked the button! 🎉";

  // Toggle the heading between its original text and the new text on each click.
  button.addEventListener("click", () => {
    const isOriginal = title.textContent === originalText;
    title.textContent = isOriginal ? newText : originalText;
    button.textContent = isOriginal ? "Reset Text" : "Change Text";
  });
});
