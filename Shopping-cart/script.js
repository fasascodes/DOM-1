// Select Elements
const plusBtns = document.querySelectorAll(".plus-btn");
const minusBtns = document.querySelectorAll(".minus-btn");
const deleteBtns = document.querySelectorAll(".delete-btn");
const likeBtns = document.querySelectorAll(".like-btn");

// Function to calculate total price
function updateTotal() {

    let total = 0;

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const price = Number(card.querySelector(".unit-price").textContent);

        const quantity = Number(card.querySelector(".quantity").textContent);

        total += price * quantity;

    });

    document.getElementById("total").textContent = total;
}

// PLUS BUTTON
plusBtns.forEach(button => {

    button.addEventListener("click", function(){

        const quantitySpan = this.previousElementSibling;

        quantitySpan.textContent = Number(quantitySpan.textContent) + 1;

        updateTotal();

    });

});

// MINUS BUTTON
minusBtns.forEach(button => {

    button.addEventListener("click", function(){

        const quantitySpan = this.nextElementSibling;

        let quantity = Number(quantitySpan.textContent);

        if(quantity > 0){

            quantity--;

            quantitySpan.textContent = quantity;

        }

        updateTotal();

    });

});

// DELETE BUTTON
deleteBtns.forEach(button => {

    button.addEventListener("click", function(){

        this.parentElement.remove();

        updateTotal();

    });

});

// LIKE BUTTON
likeBtns.forEach(button => {

    button.addEventListener("click", function(){

        this.classList.toggle("liked");

    });

});

// Initial Total
updateTotal();