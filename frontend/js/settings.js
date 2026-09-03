const saveButton = document.getElementById("saveBtn");
const cancelButton = document.getElementById("cancelBtn");
const saveMessage = document.getElementById("saveMessage");

const companyName = document.getElementById("companyName");
const valuation = document.getElementById("valuation");

const originalCompanyName = companyName.value;
const originalValuation = valuation.value;


// Save button
saveButton.addEventListener("click", () => {

    saveMessage.style.display = "inline";

    setTimeout(() => {
        saveMessage.style.display = "none";
    }, 2500);

});


// Cancel button
cancelButton.addEventListener("click", () => {

    companyName.value = originalCompanyName;
    valuation.value = originalValuation;

    saveMessage.style.display = "none";

});