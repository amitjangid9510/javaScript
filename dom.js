// 📘 JavaScript DOM Cheat Sheet (dom-basics.js)
// =============================================
// DOM = Document Object Model (HTML represented as a JS object tree)

// 🔹 1. Accessing the DOM
console.log(document);           // entire document
console.log(document.documentElement); // <html> element
console.log(document.body);      // <body>
console.log(document.title);     // title of page
document.title = "JS DOM Cheatsheet";

// 🔹 2. Selecting Elements
// -- By ID
const heading = document.getElementById("main-title");

// -- By Class
const items = document.getElementsByClassName("item");

// -- By Tag
const divs = document.getElementsByTagName("div");

// -- By CSS Selector
const firstItem = document.querySelector(".item"); // first match
const allItems = document.querySelectorAll(".item"); // NodeList of all

// 🔹 3. Traversing the DOM
const parent = heading.parentElement;
const children = parent.children;
const firstChild = parent.firstElementChild;
const lastChild = parent.lastElementChild;
const next = heading.nextElementSibling;
const prev = heading.previousElementSibling;

console.log(parent, children, firstChild, next);

// 🔹 4. Reading / Modifying Content
heading.textContent = "Hello DOM!"; // sets plain text
heading.innerHTML = "<span>Welcome to DOM</span>"; // can set HTML
console.log(heading.innerText); // visible text only

// 🔹 5. Attributes
const img = document.querySelector("img");
img.setAttribute("alt", "JavaScript Logo");
console.log(img.getAttribute("src"));
img.removeAttribute("width");

// 🔹 6. Classes
heading.classList.add("highlight");
heading.classList.remove("hidden");
heading.classList.toggle("active");
console.log(heading.classList.contains("active")); // true/false

// 🔹 7. Inline Styles
heading.style.color = "crimson";
heading.style.backgroundColor = "lightyellow";
heading.style.padding = "10px";

// 🔹 8. Creating Elements
const newDiv = document.createElement("div");
newDiv.textContent = "I was created dynamically!";
newDiv.className = "box";
document.body.appendChild(newDiv); // adds at end

// prepend / before / after / remove
document.body.prepend(newDiv);   // adds at start
heading.before("Before heading");
heading.after("After heading");
newDiv.remove(); // removes element

// 🔹 9. Insert HTML (faster)
heading.insertAdjacentHTML("beforebegin", "<p>Before heading (HTML)</p>");
heading.insertAdjacentHTML("afterend", "<p>After heading (HTML)</p>");

// 🔹 10. Cloning Elements
const cloned = heading.cloneNode(true);
document.body.appendChild(cloned);

// 🔹 11. Forms & Input Handling
const form = document.querySelector("form");
form.addEventListener("submit", e => {
  e.preventDefault(); // stops reload
  const name = document.querySelector("#name").value;
  console.log("Form submitted with name:", name);
});

// 🔹 12. Events
const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  console.log("Button clicked!");
  btn.style.background = "limegreen";
});

// Mouse & Keyboard
document.addEventListener("keydown", e => {
  console.log("Key pressed:", e.key);
});
document.addEventListener("mousemove", e => {
  console.log(`Mouse: ${e.clientX}, ${e.clientY}`);
});

// 🔹 13. Event Bubbling & Capturing
document.querySelector(".outer").addEventListener(
  "click",
  () => console.log("Outer clicked (bubble)"),
  false // bubbling phase
);
document.querySelector(".inner").addEventListener(
  "click",
  () => console.log("Inner clicked (capture)"),
  true // capturing phase
);

// 🔹 14. Event Delegation
document.querySelector(".list").addEventListener("click", e => {
  if (e.target.matches("li")) console.log("Clicked item:", e.target.textContent);
});

// 🔹 15. DOM Collections
const nodeList = document.querySelectorAll("li");
const htmlCollection = document.getElementsByClassName("item");

console.log(nodeList.length, htmlCollection.length);
console.log([...nodeList]); // convert NodeList → Array

// 🔹 16. Dataset (Custom Data Attributes)
const box = document.querySelector(".box");
console.log(box.dataset.id); // <div data-id="123"></div>
box.dataset.color = "red"; // adds/updates data-color="red"

// 🔹 17. Scroll, Dimensions, Position
console.log(window.innerWidth, window.innerHeight);
console.log(heading.offsetWidth, heading.offsetHeight);
console.log(heading.getBoundingClientRect());

// Scroll to top smoothly
window.scrollTo({ top: 0, behavior: "smooth" });

// 🔹 18. DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded!");
});

// 🔹 19. Timers
const intervalId = setInterval(() => console.log("Running..."), 1000);
setTimeout(() => {
  clearInterval(intervalId);
  console.log("Stopped!");
}, 3000);

// 🔹 20. Local Storage & Session Storage
localStorage.setItem("name", "Amit");
console.log(localStorage.getItem("name"));
localStorage.removeItem("name");
localStorage.clear();

sessionStorage.setItem("temp", "Session Data");
console.log(sessionStorage.getItem("temp"));

// 🔹 21. Clipboard (Modern API)
navigator.clipboard.writeText("Copied to clipboard!");

// 🔹 22. Custom Events
const myEvent = new Event("customEvent");
document.addEventListener("customEvent", () => console.log("Custom event fired!"));
document.dispatchEvent(myEvent);

// 🔹 23. Shadow DOM (Advanced)
const shadowHost = document.createElement("div");
const shadow = shadowHost.attachShadow({ mode: "open" });
shadow.innerHTML = "<p>Inside Shadow DOM</p>";
document.body.appendChild(shadowHost);

// 🔹 24. Intersection Observer (Lazy Loading)
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) console.log("Visible:", entry.target);
  });
});
observer.observe(document.querySelector(".observe-target"));

// 🔹 25. Cleanup Example
window.addEventListener("beforeunload", () => console.log("Goodbye!"));
