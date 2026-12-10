
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const result = document.getElementById("result");
const rateInfo = document.getElementById("rateInfo");
const status = document.getElementById("status");

async function convertCurrency() {
    const value = Number(amount.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (!amount.value || !Number.isFinite(value) || value <= 0) {
        status.innerText = "Please enter a valid amount!";
        result.innerText = "--";
        return;
    }

    status.innerText = "Fetching latest exchange rates...";
    convertBtn.disabled = true;
    convertBtn.innerText = "Please wait...";

    try {
        const response = await fetch(
            `https://open.er-api.com/v6/latest/${from}`
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        if (data.result !== "success" || !data.rates[to]) {
            throw new Error("Exchange rate unavailable");
        }

        const rate = data.rates[to];
        const converted = value * rate;

        result.innerText = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: to
        }).format(converted);

        rateInfo.innerText =
            `1 ${from} = ${rate.toFixed(4)} ${to}`;

        status.innerText =
            `Last updated: ${data.time_last_update_utc}`;

    } catch (error) {
        result.innerText = "--";
        rateInfo.innerText = "Please try again.";
        status.innerText = "Unable to fetch exchange rates.";
    } finally {
        convertBtn.disabled = false;
        convertBtn.innerText = "Convert Currency";
    }
}

convertBtn.addEventListener("click", convertCurrency);

swapBtn.addEventListener("click", () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
});

amount.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        convertCurrency();
    }
});

convertCurrency();
