// // API Base URL
// const BASE_URL = "https://v6.exchangerate-api.com/v6/a635d5aa44cb3478d2313c0a/latest/USD";

// // References
// const dropdownSelect = document.querySelectorAll(".dropdown select");
// const btn = document.querySelector("form button");
// const fromCurr = document.querySelector(".From select");
// const toCurr = document.querySelector(".To select");
// const amountInput = document.querySelector(".amount input");
// const msg = document.querySelector(".msg");

// // Populate dropdowns with currency codes
// async function populateDropdowns() {
//     try {
//         const response = await fetch(BASE_URL);
//         if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
//         const data = await response.json();
//         const currencyList = Object.keys(data.conversion_rates);

//         dropdownSelect.forEach(select => {
//             currencyList.forEach(currency => {
//                 const option = document.createElement("option");
//                 option.value = currency;
//                 option.textContent = currency;
//                 select.appendChild(option);
//             });
//         });

//         // Set defaults
//         fromCurr.value = "USD";
//         toCurr.value = "INR";
//     } 
//     catch (error) {
//         console.error("Error fetching currencies:", error);
//         msg.innerText = "Failed to load currencies. Please try again.";
//     }
// }
//    dropdownSelect.forEach(select => {
//     select.addEventListener("change", async (evt) => {
//         await updateFlag(evt.target);
//     });
// });

// const updateFlag = async (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

//     // Update the flag image in the same parent container
//     let img = element.parentElement.querySelector("img");
//     if (img) {
//         img.src = newSrc;
//     } else {
//         console.warn("Image element not found.");
//     }
// };
// // Convert currency on button click
// btn.addEventListener("click", async (event) => {
//     event.preventDefault(); // Prevent form submission

//     const fromCurrency = fromCurr.value;
//     const toCurrency = toCurr.value;
//     const amount = parseFloat(amountInput.value) || 1; // Default to 1 if input is invalid

//     try {
//         const response = await fetch(BASE_URL);
//         if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
//         const data = await response.json();

//         // Get the conversion rate
//         const conversionRates = data.conversion_rates;
//         const rate = conversionRates[toCurrency];
//         if (!rate) throw new Error(`Conversion rate for ${toCurrency} not found.`);

//         // Calculate and display the result
//         const convertedAmount = (amount * rate).toFixed(2);
//         msg.innerText = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
//     } catch (error) {
//         console.error("Error converting currency:", error);
//         msg.innerText = "Failed to fetch conversion rate. Please try again.";
//     }
// });

// // Initialize dropdowns
// populateDropdowns();
const BASE_URL = "https://v6.exchangerate-api.com/v6/a635d5aa44cb3478d2313c0a/latest/USD";
const dropdownSelect = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".From select");
const toCurr = document.querySelector(".To select");
const amountInput = document.querySelector(".amount input");
const msg = document.querySelector(".msg");



let conversionData = null;

// Populate dropdowns with currency codes
async function populateDropdowns() {
    try {
        if (!conversionData) {
            const response = await fetch(BASE_URL);
            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
            conversionData = await response.json();
        }

        const currencyList = Object.keys(conversionData.conversion_rates);
        dropdownSelect.forEach(select => {
            select.innerHTML = ""; // Prevent duplication
            currencyList.forEach(currency => {
                const option = document.createElement("option");
                option.value = currency;
                option.textContent = currency;
                select.appendChild(option);
            });
        });

        fromCurr.value = "USD";
        toCurr.value = "INR";
    } catch (error) {
        console.error("Error fetching currencies:", error);
        msg.innerText = "Failed to load currencies. Please try again.";
    }
}

// Update flag based on selected currency
async function updateFlag(element) {
    const currCode = element.value;
    const countryCode = countryList[currCode] || "default"; // Fallback
    const newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

    const img = element.parentElement.querySelector("img");
    if (img) {
        img.src = newSrc;
        img.alt = `${currCode} flag`;
    } else {
        console.warn("Image element not found.");
    }
}

dropdownSelect.forEach(select => {
    select.addEventListener("change", async (evt) => {
        await updateFlag(evt.target);
    });
});

// Convert currency on button click
btn.addEventListener("click", async (event) => {
    event.preventDefault();
    const fromCurrency = fromCurr.value;
    const toCurrency = toCurr.value;
    const amount = parseFloat(amountInput.value);

    if (!amount || amount <= 0) {
        msg.innerText = "Please enter a valid amount.";
        return;
    }

    try {
        if (!conversionData) {
            const response = await fetch(BASE_URL);
            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
            conversionData = await response.json();
        }

        const conversionRates = conversionData.conversion_rates;
        const fromRate = conversionRates[fromCurrency];
        const toRate = conversionRates[toCurrency];

        if (!fromRate || !toRate) {
            throw new Error("Invalid currency rates.");
        }

        // Calculate conversion rate
        const rate = toRate / fromRate;
        const convertedAmount = (amount * rate).toFixed(2);

        msg.innerText = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
    } catch (error) {
        console.error("Error converting currency:", error);
        msg.innerText = "Failed to fetch conversion rate. Please try again.";
    }
});

// Initialize dropdowns
populateDropdowns();

