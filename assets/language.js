const indonesian = new URLSearchParams(window.location.search).get("lang") === "id";
const language = indonesian ? "id" : "en";
const languages = document.querySelector(".languages");

document.documentElement.lang = language;
if (indonesian) document.title = "Kebijakan Privasi Aplikasi | History Rahmat Codelabs";
languages.querySelector(`[data-language="${language}"]`).setAttribute("aria-current", "true");
languages.hidden = false;
