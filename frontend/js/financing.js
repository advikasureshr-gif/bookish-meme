const modelButton = document.getElementById("modelButton");

modelButton.addEventListener("click", modelFinancing);

function modelFinancing() {

    const roundType = document.getElementById("roundType").value;

    const preMoney = Number(
        document.getElementById("preMoney").value
    );

    const raiseAmount = Number(
        document.getElementById("raiseAmount").value
    );

    const existingShares = Number(
        document.getElementById("existingShares").value
    );

    if (
        preMoney <= 0 ||
        raiseAmount <= 0 ||
        existingShares <= 0
    ) {
        alert("Please enter valid financing values.");
        return;
    }

    // Post-money valuation
    const postMoney = preMoney + raiseAmount;

    // Current price per share
    const pricePerShare = preMoney / existingShares;

    // New shares issued to investor
    const newShares = raiseAmount / pricePerShare;

    // Total shares after financing
    const totalShares = existingShares + newShares;

    // New investor ownership
    const investorOwnership =
        (newShares / totalShares) * 100;

    // Existing holder ownership percentages
    const founderBefore = 44;
    const apexBefore = 20;
    const sarahBefore = 24;

    const founderAfter =
        founderBefore * (1 - investorOwnership / 100);

    const apexAfter =
        apexBefore * (1 - investorOwnership / 100);

    const sarahAfter =
        sarahBefore * (1 - investorOwnership / 100);

    // Update metrics
    document.getElementById("postMoney").textContent =
        formatMoney(postMoney);

    document.getElementById("newShares").textContent =
        formatShares(newShares);

    document.getElementById("investorOwnership").textContent =
        formatPercent(investorOwnership);

    // Update ownership
    document.getElementById("founderAfter").textContent =
        formatPercent(founderAfter);

    document.getElementById("apexAfter").textContent =
        formatPercent(apexAfter);

    document.getElementById("sarahAfter").textContent =
        formatPercent(sarahAfter);

    document.getElementById("founderChange").textContent =
        "−" + formatPercent(founderBefore - founderAfter);

    document.getElementById("scenarioTitle").textContent =
        `${roundType} · ${formatMoney(raiseAmount)} raise`;

    document.getElementById("scenarioDilution").textContent =
        formatPercent(investorOwnership);
}


// ---------- FORMATTING ----------

function formatMoney(value) {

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