<img width="2554" height="1382" alt="Screenshot 2026-07-14 083427" src="https://github.com/user-attachments/assets/a99dd10f-406d-479e-b9a2-79ba0628f324" />
# LeetCode Metrics Dashboard

A simple LeetCode Metrics Dashboard built using **HTML, CSS, and Vanilla JavaScript**. The application fetches a user's LeetCode data through a public API and displays key statistics in a clean, responsive interface.

## Features

* Search any valid LeetCode username
* Username validation using Regular Expressions
* Fetches live data from a LeetCode API
* Displays solved problems by difficulty
* Circular progress indicators for Easy, Medium, and Hard solved problems
* Loading state while fetching data
* the UI is not build for Mobile, Because main Goal was to Use a rest API an understand APIs working

---

## Tech Stack

* **HTML5**
* **CSS3**

  * Flexbox
  * CSS Variables
  * Conic Gradients
* **JavaScript (ES6+)**

  * DOM Manipulation
  * Fetch API
  * Async/Await
  * Regular Expressions

---

## What I Learned

The primary goal of this project was to understand **how to work with APIs in JavaScript**.

While building this project, I learned:

* Making HTTP requests using the Fetch API
* Working with asynchronous JavaScript using `async`/`await`
* Handling API responses and errors
* Parsing JSON data
* Reading and understanding nested API objects
* Updating the UI dynamically using JavaScript
* Input validation using Regular Expressions
* Using CSS custom properties from JavaScript to create dynamic progress indicators

This project helped me become comfortable with the complete flow of:

**User Input → Validation → API Request → JSON Response → Dynamic UI Update**

---

## Why I Am Not Adding More Features

This project has achieved its learning objective.

There are many possible improvements, such as:

* Displaying more LeetCode statistics
* Contest information
* Heatmaps
* Better animations
* Charts and graphs
* Skeleton loading screens
* Better error handling
* Theme customization

However, instead of continuing to add features, I've decided to move on to learning **React**. The purpose of this project was to build a solid understanding of working with APIs and dynamic DOM manipulation using Vanilla JavaScript. Spending significantly more time polishing this project would provide less learning value than starting the next stage of my frontend journey.

I may revisit this project in the future and rebuild it using React to compare both approaches.

---

## Future Plans

* Rebuild this dashboard using React
* Improve UI and component structure
* Add more user statistics
* Include charts and visualizations
* Explore additional LeetCode APIs

---

## Getting Started

1. Clone the repository.
2. Open the project folder.
3. Open `index.html` in your browser.

No additional installation or build tools are required.

---

## Acknowledgements

Thanks to the public LeetCode API used in this project for providing user statistics used by the dashboard.
