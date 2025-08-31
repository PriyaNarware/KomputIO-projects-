

const tools = [
  { category: "PDF Tools", name: "SmallPDF", url: "https://smallpdf.com" },
  { category: "PDF Tools", name: "iLovePDF", url: "https://www.ilovepdf.com" },
  { category: "Image Tools", name: "TinyPNG", url: "https://tinypng.com" },
  { category: "Image Tools", name: "Remove.bg", url: "https://www.remove.bg" },
  { category: "Code Tools", name: "JSFiddle", url: "https://jsfiddle.net" },
  { category: "Code Tools", name: "CodePen", url: "https://codepen.io" },
  { category: "AI Tools", name: "ChatGPT", url: "https://chat.openai.com" },
  { category: "AI Tools", name: "Grammarly", url: "https://www.grammarly.com" },
];

const container = document.getElementById("toolContainer");
const searchInput = document.getElementById("searchInput");

function displayTools(toolList) {
  container.innerHTML = "";
  toolList.forEach(tool => {
    const card = document.createElement("div");
    card.className = "tool-card";
    card.innerHTML = `
      <h3>${tool.name}</h3>
      <p><strong>Category:</strong> ${tool.category}</p>
      <a href="${tool.url}" target="_blank">Visit Tool</a>
    `;
    container.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = tools.filter(tool =>
    tool.name.toLowerCase().includes(keyword) ||
    tool.category.toLowerCase().includes(keyword)
  );
  displayTools(filtered);
});

displayTools(tools); 
