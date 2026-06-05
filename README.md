# FAQ Toggle Page — Week 5 jQuery Homework

A simple FAQ toggle page built with HTML, CSS, and jQuery.

---

## Project Structure

```
faq-toggle/
├── index.html    → page structure and FAQ content
├── style.css     → styling and layout
└── script.js     → jQuery toggle logic
```

---

## How to Run

1. Unzip the folder
2. Open `index.html` in your browser
3. Click any question to show or hide the answer

No server needed — it runs straight in the browser.

---

## What It Does

- Clicking a question slides the answer open or closed using jQuery
- The `+` icon changes to `-` when the answer is visible
- Each FAQ item is independent

---

## jQuery Concepts Used

| Concept | Where it's used |
|---|---|
| `$(document).ready()` | Waits for page to load before running code |
| `.on("click", ...)` | Listens for a button click |
| `.next()` | Selects the answer div below the button |
| `.slideToggle()` | Animates the answer open or closed |
| `.is(":visible")` | Checks if the answer is currently showing |
| `.text()` | Updates the `+` / `-` icon |
| `.find()` | Selects the icon inside the button |

---

## Author

ALU Frontend Web Development — 2026 May Term
