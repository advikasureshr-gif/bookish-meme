const filterButtons = document.querySelectorAll(".filter-btn");
const transactions = document.querySelectorAll("#transactionTable tr");
const visibleCount = document.getElementById("visibleCount");

const total = transactions.length;

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active state
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active state
        button.classList.add("active");

        const filter = button.dataset.filter;

        let shown = 0;

        transactions.forEach(transaction => {

            const type = transaction.dataset.type;

            if (filter === "all" || type === filter) {
                transaction.style.display = "";
                shown++;
            } else {
                transaction.style.display = "none";
            }

        });

        // The "Total transactions" summary card always shows the full ledger;
        // only the footer reflects the current filter.
        visibleCount.textContent = filter === "all"
            ? `${total} transactions recorded`
            : `${shown} of ${total} transactions shown`;

    });

});
