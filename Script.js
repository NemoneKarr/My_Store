
let cartCount = 0;

const buttons = document.querySelectorAll(".product button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        alert("محصول به سبد خرید اضافه شد!");

        document.getElementById("cart-count").textContent = cartCount;

    });

});
