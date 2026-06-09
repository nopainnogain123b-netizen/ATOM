let activeInput = null;

// floating suggestion bar
const bar = document.createElement("div");
bar.style.position = "fixed";
bar.style.bottom = "20px";
bar.style.left = "50%";
bar.style.transform = "translateX(-50%)";
bar.style.background = "#111";
bar.style.color = "white";
bar.style.padding = "10px";
bar.style.borderRadius = "10px";
bar.style.zIndex = "999999";
bar.style.display = "flex";
bar.style.gap = "8px";
bar.style.fontSize = "14px";
document.body.appendChild(bar);

// detect input box
document.addEventListener("focusin", (e) => {
  if (
    e.target.tagName === "TEXTAREA" ||
    (e.target.tagName === "INPUT" && e.target.type === "text")
  ) {
    activeInput = e.target;
  }
});

// handle typing
document.addEventListener("input", (e) => {
  if (!activeInput) return;

  const text = activeInput.value;

  // learn from typing
  learn(text);

  // get suggestions
  const suggestions = getSuggestions(text);

  renderSuggestions(suggestions);
});

// render UI
function renderSuggestions(list) {
  bar.innerHTML = "";

  list.forEach(item => {
    const btn = document.createElement("div");

    btn.textContent = item;
    btn.style.padding = "5px 10px";
    btn.style.background = "#333";
    btn.style.borderRadius = "6px";
    btn.style.cursor = "pointer";

    btn.onclick = () => {
      if (activeInput) {
        activeInput.value += " " + item;
        activeInput.focus();
      }
    };

    bar.appendChild(btn);
  });
}