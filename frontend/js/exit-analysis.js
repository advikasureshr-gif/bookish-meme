const analyzeButton = document.getElementById("analyzeButton");

const exitValueInput = document.getElementById("exitValue");
const entryValuationInput = document.getElementById("entryValuation");
const investorOwnershipInput = document.getElementById("investorOwnership");

const exitMetric = document.getElementById("exitMetric");
const investorProceeds = document.getElementById("investorProceeds");
const moic = document.getElementById("moic");

const founderProceeds = document.getElementById("founderProceeds");
const apexProceeds = document.getElementById("apexProceeds");
const sarahProceeds = document.getElementById("sarahProceeds");
const employeeProceeds = document.getElementById("employeeProceeds");

const bannerMoic = document.getElementById("bannerMoic");

const scenarios = document.querySelectorAll(".scenario");


function analyzeExit() {

    const exitValue = Number(exitValueInput.value);
    const entryValuation = Number(entryValuationInput.value);
    const investorOwnership = Number(investorOwnershipInput.value);

    if (
        exitValue <= 0 ||
        entryValuation <= 0 ||
        investorOwnership < 0 ||
        investorOwnership > 100
    ) {
        alert("Please enter valid exit assumptions.");
        return;
    }

    const founderOwnership = 44;
    const apexOwnership = 20;
    const sarahOwnership = 24;
    const employeeOwnership = 12;

    const investorReturn =
        exitValue * (investorOwnership / 100);

    const multiple =
        exitValue / entryValuation;

    // Update metrics

    exitMetric.textContent =
        formatMoney(exitValue);

    investorProceeds.textContent =
        formatMoney(investorReturn);

    moic.textContent =
        multiple.toFixed(1) + "×";

    bannerMoic.textContent =
        multiple.toFixed(1) + "×";

    // Update shareholder proceeds

    founderProceeds.textContent =
        formatMoney(exitValue * founderOwnership / 100);

    apexProceeds.textContent =
        formatMoney(exitValue * apexOwnership / 100);

    sarahProceeds.textContent =
        formatMoney(exitValue * sarahOwnership / 100);

    employeeProceeds.textContent =
        formatMoney(exitValue * employeeOwnership / 100);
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


// Analyze button

analyzeButton.addEventListener("click", analyzeExit);


// Scenario cards

scenarios.forEach(scenario => {

    scenario.addEventListener("click", () => {

        scenarios.forEach(item => {
            item.classList.remove("selected");
        });

        scenario.classList.add("selected");

        const value =
            Number(scenario.dataset.value);

        exitValueInput.value = value;

        analyzeExit();
    });

});