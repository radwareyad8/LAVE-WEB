// Shop Now Buttons
let shopButtons = document.querySelectorAll(".shop-btn");

shopButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Thank you for visiting LAVÉ!");
    });
});