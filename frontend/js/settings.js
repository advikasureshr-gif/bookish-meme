const saveButton = document.getElementById("saveBtn");
const cancelButton = document.getElementById("cancelBtn");
const saveMessage = document.getElementById("saveMessage");

const companyName = document.getElementById("companyName");
const valuation = document.getElementById("valuation");

const STORAGE_KEY = "equityledger.settings";

// "Cancel" reverts to the last saved state, not the original page load
let savedCompanyName = companyName.value;
let savedValuation = valuation.value;

// Restore previously saved settings (storage can be unavailable)
try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (stored && stored.companyName && stored.valuation) {
        savedCompanyName = stored.companyName;
        savedValuation = stored.valuation;
        companyName.value = savedCompanyName;
        valuation.value = savedValuation;
    }
} catch (error) {
    // ignore: fall back to the defaults in the HTML
}

let messageTimer;

function showMessage(text, isError) {
    saveMessage.textContent = text;
    saveMessage.style.color = isError ? "var(--rose-dark)" : "";
    saveMessage.style.display = "inline";

    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => {
        saveMessage.style.display = "none";
    }, 2500);
}

// "$50,000,000", "50000000" or "50,000,000" -> 50000000 (NaN if invalid)
function parseMoney(text) {
    const cleaned = text.replace(/[$,\s]/g, "");
    return /^\d+(\.\d+)?$/.test(cleaned) ? Number(cleaned) : NaN;
}

function formatDollars(amount) {
    return "$" + Math.round(amount).toLocaleString("en-US");
}


// Save button
saveButton.addEventListener("click", () => {

    const name = companyName.value.trim();
    const amount = parseMoney(valuation.value);

    if (!name) {
        showMessage("Company name can't be empty.", true);
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        showMessage("Enter a valuation greater than zero, e.g. $50,000,000.", true);
        return;
    }

    companyName.value = name;
    valuation.value = formatDollars(amount);

    savedCompanyName = companyName.value;
    savedValuation = valuation.value;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            companyName: savedCompanyName,
            valuation: savedValuation
        }));
    } catch (error) {
        // storage unavailable: settings still apply for this visit
    }

    showMessage("Changes saved successfully.", false);

});


// Cancel button
cancelButton.addEventListener("click", () => {

    companyName.value = savedCompanyName;
    valuation.value = savedValuation;

    saveMessage.style.display = "none";

});
