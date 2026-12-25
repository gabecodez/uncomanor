const menu = document.querySelector<HTMLButtonElement>(".menu")!;
const sections = document.getElementById("sections")!;
function showMenu(open: boolean) {
  sections.classList.toggle("open",open);
  menu.setAttribute("aria-expanded",String(open));
}
menu.onclick = () => showMenu(!sections.classList.contains("open"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && sections.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", event => {
  if (!(event.target as Element).closest("header")) showMenu(false);
});

const key = "uncomanor-saved";
const list = document.querySelector("#saved");
const buttons = document.querySelectorAll<HTMLButtonElement>("[data-save]");
const notice = document.querySelector("#notice")!;
let saved = new Set<string>();
let timer: ReturnType<typeof setTimeout>;
function announce(text: string) {
  notice.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => { notice.textContent = ""; }, 2600);
}
function refresh() {
  for (const button of buttons) {
    const active = saved.has(button.dataset.save!);
    button.setAttribute("aria-pressed", String(active));
    button.querySelector("span")!.textContent = active ? "Saved" : "Save";
    if (list) button.closest("article")!.hidden = !active;
  }
  if (list) {
    list.querySelector<HTMLElement>(".empty")!.hidden = !!list.querySelector("article:not([hidden])");
    list.classList.add("ready");
  }
}
function restore() {
  try { saved = new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
  catch { saved = new Set(); }
  refresh();
}
restore();
window.addEventListener("pageshow", restore);
window.addEventListener("storage", restore);
buttons.forEach(button => button.onclick = () => {
  const id = button.dataset.save!;
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  try {
    localStorage.setItem(key,JSON.stringify([...saved]));
    announce(saved.has(id) ? "Article saved" : "Removed from saved articles");
  } catch {
    restore();
    announce("Enable browser storage to save articles.");
    return;
  }
  refresh();
});

const input = document.querySelector<HTMLInputElement>(".query input");
const results = document.getElementById("results");
if (input && results) {
  const cards = [...results.querySelectorAll<HTMLElement>("article")].map(card => ({
    card, title: card.querySelector("h3")!.textContent.toLowerCase(),
    text: card.querySelector(".tag")!.textContent.toLowerCase() + " " + card.dataset.text,
  }));
  function filter(query: string) {
    const words = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    let count = 0;
    for (const {card,title,text} of cards) {
      card.hidden = !words.every(word => title.includes(word) || text.includes(word));
      card.style.order = String(-words.filter(word => title.includes(word)).length);
      if (!card.hidden) count++;
    }
    results!.querySelector<HTMLElement>(".empty")!.hidden = count > 0;
    document.getElementById("count")!.textContent = count + (count === 1 ? " article" : " articles");
  }
  input.value = (new URLSearchParams(location.search).get("q") ?? "").slice(0,120);
  input.addEventListener("input", () => filter(input.value));
  filter(input.value);
  input.focus({preventScroll:true});
}
