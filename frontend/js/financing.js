// Current cap table (share counts). Keep in sync with cap-table.html until
// this page reads from real data.
const HOLDERS = [
    { key: "founder",  shares: 5500000 },
    { key: "apex",     shares: 2500000 },
    { key: "sarah",    shares: 3000000 },
    { key: "employee", shares: 1500000 }
];

// Price paid in the most recent round (Series A: $10M for 2.5M shares)
const LAST_ROUND_PRICE = 4.0;

const modelButton = document.getElementById("modelButton");
const formError = document.getElementById("formError");

modelButton.addEventListener("click", modelFinancing);

["preMoney", "raiseAmount"].forEach(id => {
    document.getElementById(id).addEventListener("keydown", event => {
        if (event.key === "Enter") modelFinancing();
    });
});


function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
}

function clearError() {
    formError.hidden = true;
    formError.textContent = "";
}


function modelFinancing() {

    clearError();

    const roundType = document.getElementById("roundType").value;
    const preMoney = Number(document.getElementById("preMoney").value);
    const raiseAmount = Number(document.getElementById("raiseAmount").value);

    // Existing shares always come from the cap table, never from user input
    const existingShares = HOLDERS.reduce((sum, h) => sum + h.shares, 0);

    if (!Number.isFinite(preMoney) || preMoney <= 0 ||
        !Number.isFinite(raiseAmount) || raiseAmount <= 0) {
        showError("Enter a pre-money valuation and raise amount greater than zero.");
        return;
    }

    // Post-money valuation
    const postMoney = preMoney + raiseAmount;

    // Price per share at this round
    const pricePerShare = preMoney / existingShares;

    // New shares are whole units, so round down
    const newShares = Math.floor(raiseAmount / pricePerShare);

    // Total shares after financing
    const totalShares = existingShares + newShares;

    // New investor ownership (as a percentage of post-round shares)
    const investorOwnership = (newShares / totalShares) * 100;

    // Metrics
    setText("postMoney", formatMoney(postMoney));
    setText("newShares", formatShares(newShares));
    setText("investorOwnership", formatPercent(investorOwnership));

    const stepUp = ((pricePerShare / LAST_ROUND_PRICE) - 1) * 100;
    const stepUpText = stepUp >= 0
        ? `+${stepUp.toFixed(1)}% vs last round`
        : `${stepUp.toFixed(1)}% vs last round (down round)`;
    setText("pricePerShare", `At $${pricePerShare.toFixed(2)} / share (${stepUpText})`);

    // Ownership before / after for every existing holder
    HOLDERS.forEach(holder => {
        const before = (holder.shares / existingShares) * 100;
        const after = (holder.shares / totalShares) * 100;
        const change = after - before;

        setText(`${holder.key}Before`, formatPercent(before));
        setText(`${holder.key}After`, formatPercent(after));
        setText(`${holder.key}Change`, formatChange(change));
    });

    setText("newInvestorAfter", formatPercent(investorOwnership));
    setText("newInvestorChange", "+" + formatPercent(investorOwnership));

    setText("scenarioTitle", `${roundType} · ${formatMoney(raiseAmount)} raise`);
    setText("scenarioDilution", formatPercent(investorOwnership));
}


function setText(id, text) {
    document.getElementById(id).textContent = text;
}


// ---------- FORMATTING ----------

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


function formatShares(value) {

    if (value >= 1000000) {
        return (value / 1000000).toFixed(3) + "M";
    }

    if (value >= 1000) {
        return (value / 1000).toFixed(1) + "K";
    }

    return value.toFixed(0);
}


function formatPercent(value) {
    return value.toFixed(1) + "%";
}


function formatChange(value) {
    const sign = value < 0 ? "−" : "+";
    return sign + Math.abs(value).toFixed(1) + "%";
}
