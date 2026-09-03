const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
    item.addEventListener("click", () => {
        const page = item.dataset.page;

        if (page) {
            window.location.href = page;
        }
    });
});