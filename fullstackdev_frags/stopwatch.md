# ⏱️ Stopwatch Pro

A lightweight, browser-based stopwatch built using **HTML, CSS and Vanilla JavaScript**. This project focuses on fundamental JavaScript concepts such as DOM manipulation, event handling, time calculations, intervals and state management.

## 🚀 Features

- **Start:** Starts the stopwatch.
- **Pause:** Temporarily stops the stopwatch without losing elapsed time.
- **Resume:** Continues timing from where it was paused.
- **Reset:** Resets the stopwatch and clears lap history.
- **Lap Recording:** Records the current elapsed time in the lap history.
- **Time Formatting:** Displays hours, minutes, seconds and centiseconds.
- **Responsive Layout:** Provides a clean interface across different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure and layout |
| CSS3 | Styling and responsive design |
| JavaScript (Vanilla JS) | Stopwatch functionality and logic |

No external libraries or frameworks are required.

## 📂 Project Structure

```text
Stopwatch-Pro/
│
└── index.html
```

The project is currently implemented in a single HTML file, containing the HTML structure, internal CSS and JavaScript.

## ⚙️ How It Works

### 1. Time Management

The stopwatch uses three primary variables:

```javascript
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
```

- `startTime`: Stores the effective starting timestamp.
- `elapsedTime`: Stores the accumulated elapsed time in milliseconds.
- `timerInterval`: Stores the interval ID used to control the timer.

### 2. Starting the Stopwatch

The `Date.now()` method retrieves the current timestamp in milliseconds.

```javascript
startTime = Date.now() - elapsedTime;
```

Subtracting the previously accumulated elapsed time allows the stopwatch to resume from its previous state.

### 3. Updating the Timer

The `setInterval()` method repeatedly updates the elapsed time and refreshes the display.

```javascript
timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
}, 10);
```

The interval requests an update every 10 milliseconds. Actual execution timing may vary depending on browser scheduling.

### 4. Time Formatting

The stopwatch converts milliseconds into hours, minutes, seconds and centiseconds using mathematical calculations.

```javascript
let hours = Math.floor(time / 3600000);
let minutes = Math.floor((time % 3600000) / 60000);
let seconds = Math.floor((time % 60000) / 1000);
let milliseconds = Math.floor((time % 1000) / 10);
```

The `padStart()` method ensures that single-digit values are displayed with a leading zero.

### 5. Lap Recording

The lap functionality captures the current displayed stopwatch time and adds it to the lap history using DOM manipulation.

## ▶️ Getting Started

You don't need to install any dependencies.

1. Clone this repository:

```bash
git clone https://github.com/Shrijit0105/Stopwatch-Pro.git
```

2. Open the project folder.
3. Open `index.html` in your preferred web browser.
4. Press **Start** to begin timing.

Alternatively, open the project directly using the VS Code Live Server extension.

## 🧠 JavaScript Concepts Practised

This project helped explore and practise:

- Variables and data types
- Functions and function execution
- Arrow functions
- Conditional statements
- Event listeners
- DOM selection and manipulation
- `Date.now()`
- `setInterval()` and `clearInterval()`
- Mathematical operations
- Template literals
- String methods such as `padStart()`
- Basic state management

## 🔮 Future Improvements

Potential improvements for future versions:

- [ ] Individual lap duration calculation
- [ ] Best and worst lap identification
- [ ] Millisecond precision improvements using `performance.now()`
- [ ] Keyboard shortcuts
- [ ] Export lap history
- [ ] Dark/light theme toggle
- [ ] Improved mobile responsiveness
- [ ] Better accessibility and button-state management

## 🎯 Project Objective

The primary objective of this project is to strengthen my understanding of JavaScript fundamentals through practical implementation.

Rather than relying entirely on libraries or frameworks, this project uses Vanilla JavaScript to explore how browser-based applications manage time, events, user interactions and application state.

---

**Built with curiosity, experimentation and Vanilla JavaScript.**

*One project at a time. One concept at a time.* 🚀
