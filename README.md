# Expense Tracker

A performance-optimized vanilla JavaScript dashboard designed to track salary, log expenses, and visualize real-time financial state. Built as part of a professional engineering pipeline simulating strict deployment requirements.

## Live Demo

[**View the Live Site Here**](https://expense-tracker-hub.netlify.app/)

## Preview

![alt text](assets/image.png)
![alt text](assets/image2.png)

## Engineering Features

- **State Management:** Core vanilla JS logic handling arrays, parsing, and mathematical state without front-end frameworks.
- **Data Persistence:** Seamless integration with the browser's `localStorage` to ensure state survives hard refreshes.
- **Interactive Visualization:** Dynamic doughnut chart rendered via Chart.js to compare remaining balance vs. total expenses, utilizing strict canvas lifecycle management (`.update()`).
- **Global Currency API:** Real-time ExchangeRate-API integration utilizing `Intl.NumberFormat` for accurate global currency conversions.
- **PDF Generation:** Client-side jsPDF integration to instantly download formatted financial ledgers.
- **Dynamic Alerts:** Automated DOM manipulation triggering UI warnings when the balance drops below 10% of the initial salary.

## Tech Stack

- **HTML5:** Semantic architecture heavily optimized for accessibility (ARIA labels, screen-reader utilities) and SEO.
- **CSS3:** Custom design token system (CSS Variables), Flexbox, and CSS Grid for a pixel-perfect, responsive UI layout. No utility frameworks used.
- **JavaScript (ES6+):** Pure DOM manipulation, async/await API fetching, and secure event delegation.
- **Libraries (CDN):** Chart.js, jsPDF.

## Local Development

Because this module relies entirely on native browser APIs and CDN injections, no build step or package manager is required.

---

_Engineered for Prodesk IT Sprint 2._
