import { trimTo10Digits } from "./helpers.js";

const FROM_DEFAULT_CURRENCY = "EUR";
const TO_DEFAULT_CURRENCY = "RUB";
const EXCHANGE_RATE_API_LINK = "https://v6.exchangerate-api.com/v6/cd2483cb07663064a9b3276f/latest";

const fromSelect = document.querySelector("[data-from-select]");
const toSelect = document.querySelector("[data-to-select]");

const exchangeRatesInfo = document.querySelector("[data-exchange-rates-info]");
const swapBtn = document.querySelector("[data-swap-btn");

const firstInput = document.querySelector("[data-first-exchange-input]");
const secondInput = document.querySelector("[data-second-exchange-input]");

let rates = {};

fromSelect.addEventListener("change", () => updateExchangeRates());
toSelect.addEventListener("change", () => renderInfo());

firstInput.addEventListener("change", () => {
    secondInput.value = trimTo10Digits(firstInput.value * rates[toSelect.value]);
});

secondInput.addEventListener("change", () => {
    firstInput.value = trimTo10Digits(secondInput.value / rates[toSelect.value]);
});

swapBtn.addEventListener("click", () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    updateExchangeRates();
});

const updateExchangeRates = async () => {
    try {
        const response = await fetch(`${EXCHANGE_RATE_API_LINK}/${fromSelect.value}`);
        const ratesData = await response.json();

        rates = ratesData.conversion_rates;
        renderInfo();
    } catch (error) {
        console.log(`Appeared error ${error} at fromSelectChange`);
    }
};

const renderInfo = () => {
    exchangeRatesInfo.textContent = `${rates[fromSelect.value]} ${fromSelect.value} = ${rates[toSelect.value]} ${toSelect.value}`;

    firstInput.value = rates[fromSelect.value];
    secondInput.value = rates[toSelect.value];
};

const populateSelects = () => {
    fromSelect.innerHTML = "";
    toSelect.innerHTML = "";

    const ratesNames = Object.keys(rates);

    ratesNames.forEach((rate) => {
        fromSelect.innerHTML += `<option value="${rate}" ${rate === FROM_DEFAULT_CURRENCY ? "selected" : ""}>${rate}</option>`;
        toSelect.innerHTML += `<option value="${rate}" ${rate === TO_DEFAULT_CURRENCY ? "selected" : ""}>${rate}</option>`;
    });
};

const getInitialRates = async () => {
    try {
        const response = await fetch(`${EXCHANGE_RATE_API_LINK}/${FROM_DEFAULT_CURRENCY}`);
        const ratesData = await response.json();

        rates = ratesData.conversion_rates;
        populateSelects();
        renderInfo();
    } catch (error) {
        console.log(`Appeared error ${error} at getInitialRates`);
    }
};

getInitialRates();
