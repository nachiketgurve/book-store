const cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cartContainer");

let total = 0;

function loadCart() {

    container.innerHTML = "";

    total = 0;

    cart.forEach((book, index) => {

        total += book.price * book.quantity;

        container.innerHTML += `

        <div class="book-card">

            <img src="${book.image}">

            <h3>${book.title}</h3>

            <p>₹${book.price}</p>

            <p>Quantity : ${book.quantity}</p>

            <button onclick="increase(${index})">

            +

            </button>

            <button onclick="decrease(${index})">

            -

            </button>

            <button onclick="removeBook(${index})">

            Remove

            </button>

        </div>

        `;

    });

    document.getElementById("total").innerHTML =
    "Total : ₹" + total;

}

function increase(index){

    cart[index].quantity++;

    save();

}

function decrease(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }

    save();

}

function removeBook(index){

    cart.splice(index,1);

    save();

}

function save(){

    localStorage.setItem("cart",JSON.stringify(cart));

    loadCart();

}

loadCart();