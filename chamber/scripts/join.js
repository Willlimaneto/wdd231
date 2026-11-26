const openButtons = document.querySelectorAll("[data-modal]");

openButtons.forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById(button.dataset.modal).showModal();
    });
});

const closeButtons = document.querySelectorAll(".close-modal");

closeButtons.forEach(button => {
    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });
});


document.querySelector("#timestamp").value = new Date().toISOString();