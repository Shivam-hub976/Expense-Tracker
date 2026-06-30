1. Explain the engineering rationale behind using the `.sr-only` class combination of `clip: rect(0,0,0,0)` and `white-space: nowrap`.
2. Analyze the technical implementation of `*:focus-visible` vs standard `:focus` for keyboard accessibility.
3. Explain the impact of `-webkit-font-smoothing: antialiased` on typography rendering and browser-specific display behaviors.
4. Clarify the behavior of `grid-template-columns: 1fr 1fr` compared to percentage-based layouts within CSS Grid.
5. Define the functional difference between `overflow-wrap` (text rendering) and `flex-wrap` (layout flow).
6. Explain the specific use-case for `!important` in utility classes like `.hidden` versus its misuse in main layouts.
7. Analyze the performance implications of targeting specific CSS properties in `transition` (e.g., `border-color`) versus using `all`.
8. Explain the necessity of `max-width: 100%` and `overflow: hidden` when embedding Chart.js canvas elements within flexible grid containers.
9. Clarify the architectural role of the global `state` object and the rationale for using `exchangeRate: 1` as a multiplicative identity.
10. Explain the purpose of initializing `allRates` as an empty object and its role in asynchronous API caching.
11. Analyze the 'State Hydration' pattern: Explain the `loadState` and `saveState` logic using `JSON.stringify` and `localStorage`.
12. Explain the data flow in `formatMoney()`: Why is the `Intl.NumberFormat` API preferred over manual string concatenation for currency?
13. Explain the concept of 'Event Delegation' in the context of the expense list delete-button listeners."
14. Analyze the 'renderUI' function: How does the State-Driven UI pattern ensure the DOM stays in sync with data?
15. Explain the necessity of the `if (expenseChart)` check within the `updateChart` function to prevent memory leaks.
16. Clarify the browser lifecycle event `DOMContentLoaded` and why initializing logic inside this listener is critical for DOM-ready execution.
17. Explain the defensive programming strategy used in the PDF export function (`jsPDF` integration), specifically checking for the library existence before execution.

18. Discuss the coordinate-based rendering logic in `jsPDF` compared to standard HTML/CSS rendering, and how to implement dynamic pagination.
19. Analyze the resilience pattern in `initializeCurrencies`: How does the `try-catch` block and 'offline' mode fallback enhance application reliability?

20. How can I optimize for a 100% Lighthouse score while focusing on architectural integrity, specifically addressing Core Web Vitals like LCP (Largest Contentful Paint) and CLS (Cumulative Layout Shift) rather than just applying quick fixes?

21. Explain this error (...).
