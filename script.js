// 1. Grab the HTML elements by their exact IDs
const editor = document.getElementById("editor");
const preview = document.getElementById("preview");
const wordCount = document.getElementById("word-count");
const charCount = document.getElementById("char-count");

// 2. Function to convert Markdown symbols into safe HTML
function parseMarkdown(text) {
  // Step A: Escape raw HTML tags so users can't break the page
  let html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Step B: Convert Headings (#, ##, ###)
  html = html.replace(/^### (.*$)/gim, "<h3>$1</h3>");
  html = html.replace(/^## (.*$)/gim, "<h2>$1</h2>");
  html = html.replace(/^# (.*$)/gim, "<h1>$1</h1>");

  // Step C: Convert Bold (**text**) and Italic (*text*)
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");

  // Step D: Convert Links ([text](url))
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');

  // Step E: Convert line breaks so Enter creates new lines
  html = html.replace(/\n/g, "<br>");

  return html;
}

// 3. Function to update the Preview, Counters, and Auto-Save
function updateEditor() {
  const rawText = editor.value;

  // Render the converted HTML into the right pane
  preview.innerHTML = parseMarkdown(rawText);

  // Update Character Count
  charCount.textContent = `Characters: ${rawText.length}`;

  // Update Word Count (ignores extra spaces)
  const trimmedText = rawText.trim();
  const words = trimmedText === "" ? 0 : trimmedText.split(/\s+/).length;
  wordCount.textContent = `Words: ${words}`;

  // Auto-save your work inside the browser
  localStorage.setItem("markdownDraft", rawText);
}

// 4. Listen for every keystroke in the left box
editor.addEventListener("input", updateEditor);

// 5. Restore saved work when the page opens or refreshes
window.addEventListener("DOMContentLoaded", function () {
  const savedDraft = localStorage.getItem("markdownDraft");
  if (savedDraft) {
    editor.value = savedDraft;
    updateEditor();
  }
});
