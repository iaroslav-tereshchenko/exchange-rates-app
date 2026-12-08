# Exchange Rates

A currency converter: pick two currencies, enter an amount in either
field and see the converted value. Rates are loaded from a public API.
A learning project.

🔗 Live demo: https://iaroslav-tereshchenko.github.io/exchange-rates-app/

## Features

- Live exchange rates for all available currencies
- Two-way conversion: edit either input, the other updates
- Swap button for the currency pair
- Current rate shown under the inputs

## Tech stack

HTML, CSS, vanilla JavaScript,
[ExchangeRate-API](https://www.exchangerate-api.com)

## What I practiced

- Fetching and parsing JSON with `fetch`, `async/await`, `try/catch`
- Rendering `<select>` options dynamically from API data
- Events (`change`, `click`) and two-way input synchronization
- Splitting code into ES modules (`import` / `export`)
- Formatting numbers with `toPrecision`

## Note about the API key

This is a front-end only project, so the free-tier API key is embedded
in `script.js` and is visible to anyone. It is a learning key with no
payment data attached. The free plan has a monthly request limit, so if
rates stop loading, the limit may have been reached. To use your own
key, get one for free on the ExchangeRate-API website and replace the
`EXCHANGE_RATE_API_LINK` constant in `script.js`.

## Possible improvements

- Show an error message when the API is unavailable
- Update the result while typing (`input` event)
- Remember the last selected currencies in localStorage
- Move the API call to a small backend so the key is not exposed

![Exchange rates app](screenshots/preview.webp)
