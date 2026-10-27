const analyzeButton = document.getElementById("analyzeButton");
const formError = document.getElementById("formError");

const exitValueInput = document.getElementById("exitValue");
const entryValuationInput = document.getElementById("entryValuation");
const entryOwnershipInput = document.getElementById("entryOwnership");
const investorOwnershipInput = document.getElementById("investorOwnership");

const scenarios = document.querySelectorAll(".scenario");

// Everyone except the tracked investor (Apex Ventures), by share count.
// They split whatever ownership the investor does not hold.
const OTHER_HOLDERS = [
    { key: "founder",  shares: 5500000 },
    { key: "sarah",    shares: 3000000 },
    { key: "employee", shares: 1500000 }
];
const OTHER_SHARES = OTHER_HOLDERS.reduce((sum, h) => sum + h.shares, 0);


function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
}


function analyzeExit() {

    formError.hidden = true;

    const exitValue = Number(exitValueInput.value);
    const entryValuation = Number(entryValuationInput.value);
    const entryOwnership = Number(entryOwnershipInput.value);
    const exitOwnership = Number(investorOwnershipInput.value);

    if (!Number.isFinite(exitValue) || exitValue <= 0 ||
        !Number.isFinite(entryValuation) || entryValuation <= 0) {
        showError("Enter exit and entry valuations greater than zero.");
        return;
    }

    if (!Number.isFinite(entryOwnership) || entryOwnership <= 0 || entryOwnership > 100 ||
        !Number.isFinite(exitOwnership) || exitOwnership < 0 || exitOwnership > 100) {
        showError("Ownership must be between 0% and 100% (entry ownership above 0%).");
        return;
    }

    // Capital the investor put in = ownership bought x post-money valuation
    const invested = (entryOwnership / 100) * entryValuation;

    const investorReturn = exitValue * (exitOwnership / 100);

    // MOIC = proceeds / capital invested (reflects dilution since entry)
    const multiple = investorReturn / invested;

    setText("exitMetric", formatMoney(exitValue));
    setText("investorProceeds", formatMoney(investorReturn));
    setText("moic", multiple.toFixed(1) + "×");
    setText("bannerMoic", multiple.toFixed(1) + "×");
    setText("bannerTitle", formatMoney(exitValue) + " company exit");

    // Shareholder table: investor holds exitOwnership, the rest split the remainder
    setText("apexOwn", exitOwnership.toFixed(1) + "%");
    setText("apexProceeds", formatMoney(investorReturn));

    OTHER_HOLDERS.forEach(holder => {
        const ownership = (100 - exitOwnership) * (holder.shares / OTHER_SHARES);
        setText(`${holder.key}Own`, ownership.toFixed(1) + "%");
        setText(`${holder.key}Proceeds`, formatMoney(exitValue * ownership / 100));
    });

    // Keep the scenario cards in sync with the typed value
    scenarios.forEach(item => {
        item.classList.toggle("selected", Number(item.dataset.value) === exitValue);
    });
}


function setText(id, text) {
    document.getElementById(id).textContent = text;
}


function formatMoney(value) {

    if (value >= 1000000000) {
        return "$" + (value / 1000000000).toFixed(1) + "B";
    }

    if (value >= 1000000) {
        return "$" + (value / 1000000).toFixed(1) + "M";
    }

    if (value >= 1000) {
        return "$" + (value / 1000).toFixed(1) + "K";
    }

    return "$" + value.toFixed(0);
}


// Analyze button + Enter key

analyzeButton.addEventListener("click", analyzeExit);

[exitValueInput, entryValuationInput, entryOwnershipInput, investorOwnershipInput]
    .forEach(input => {
        input.addEventListener("keydown", event => {
            if (event.key === "Enter") analyzeExit();
        });
    });


// Scenario cards

scenarios.forEach(scenario => {

    scenario.addEventListener("click", () => {

        exitValueInput.value = Number(scenario.dataset.value);

        analyzeExit();
    });

});
