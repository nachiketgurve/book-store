fetch("/products")

.then(res=>res.json())

.then(data=>{

const container=document.getElementById("book-container");

data.forEach(book=>{

container.innerHTML+=`

<div class="card">

<img src="/${book.image}">

<h2>${book.book_name}</h2>

<p class="price">₹${book.price}</p>

<div class="buttons">

<button class="buy">Buy</button>

<button class="cart" onclick="addCart(${book.id})">

Add To Cart

</button>

</div>

</div>

`;

});

});

function addCart(id){

fetch("/cart",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

product_id:id

})

})

.then(res=>res.json())

.then(data=>{

alert(data.message);

});

}