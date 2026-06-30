const id = new URLSearchParams(window.location.search).get("id");

async function loadBook() {

    try {

        const response = await fetch(`http://localhost:3000/products/${id}`);

        const data = await response.json();

        const book = data.book;

        document.getElementById("bookDetails").innerHTML = `

        <div class="details-container">

            <div class="details-image">

                <img src="images/${book.image}">

            </div>

            <div class="details-info">

                <h1>${book.book_name}</h1>

                <p class="rating">⭐⭐⭐⭐⭐</p>

                <h2>₹${book.price}</h2>

                <p>

                This book is available in BookVerse.

                Start reading today and improve your knowledge.

                </p>

                <div class="details-buttons">

                    <button onclick="addToCart(
                    ${book.id},
                    '${book.book_name}',
                    ${book.price},
                    'images/${book.image}'
                    )">

                    Add To Cart

                    </button>

                    <button onclick="buyNow()">

                    Buy Now

                    </button>

                </div>

            </div>

        </div>

        `;

    }

    catch(error){

        console.log(error);

    }

}

loadBook();

function buyNow(){

alert("Checkout page coming next!");

}

function addToCart(id,title,price,image){

let cart=JSON.parse(localStorage.getItem("cart"))||[];

const existing=cart.find(item=>item.id===id);

if(existing){

existing.quantity++;

}else{

cart.push({

id,
title,
price,
image,
quantity:1

});

}

localStorage.setItem("cart",JSON.stringify(cart));

alert("Added To Cart");

}