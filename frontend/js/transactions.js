const filterButtons = document.querySelectorAll(".filter-btn");
const transactions = document.querySelectorAll("#transactionTable tr");
const totalTransactions = document.getElementById("totalTransactions");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active state
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active state
        button.classList.add("active");

        const filter = button.dataset.filter;

        let visibleCount = 0;

        transactions.forEach(transaction => {

            const type = transaction.dataset.type;

            if (filter === "all" || type === filter) {
                transaction.style.display = "";
                visibleCount++;
            } else {
                transaction.style.display = "none";
            }

        });

        totalTransactions.textContent = visibleCount;

    });

});