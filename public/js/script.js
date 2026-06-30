// ============================================
// BookVerse - script.js (Version 2.0)
// ============================================

const API_URL = "http://localhost:3000/products";
const CART_API = "http://localhost:3000/cart";

const container = document.getElementById("book-container");
const search = document.getElementById("search");

// ============================================
// Load Books
// ============================================
async function loadBooks(searchText = "") {

    try {

        const response = await fetch(
            `${API_URL}?search=${encodeURIComponent(searchText)}`
        );

        const data = await response.json();

        if (data.success) {

            displayBooks(data.books);

        } else {

            container.innerHTML = "<h2>No Books Found</h2>";

        }

    } catch (error) {

        console.error(error);

        container.innerHTML = "<h2>Unable to load books.</h2>";

    }

}

// ============================================
// Display Books
// ============================================
function displayBooks(books) {

    if (!container) return;

    container.innerHTML = "";

    if (!books || books.length === 0) {

        container.innerHTML = `
            <h2 style="text-align:center;">
                📚 No Books Found
            </h2>
        `;

        return;

    }

    books.forEach(book => {

        container.innerHTML += `

        <div class="book-card">

            <img
                src="images/${book.image}"
                alt="${book.book_name}"
                onclick="openBook(${book.id})"
                style="cursor:pointer"
            >

            <h3>${book.book_name}</h3>

            <p>⭐⭐⭐⭐⭐ (4.8)</p>

            <h4>₹${book.price}</h4>

            <div class="book-buttons">

                <button onclick="openBook(${book.id})">
                    📖 View Details
                </button>

                <button onclick="addToCart(${book.id})">
                    🛒 Add To Cart
                </button>

            </div>

        </div>

        `;

    });

}

// ============================================
// Search
// ============================================
if (search) {

    search.addEventListener("keyup", function () {

        loadBooks(search.value);

    });

}

// ============================================
// Open Book
// ============================================
function openBook(id) {

    window.location.href = `book-details.html?id=${id}`;

}

// ============================================
// Add To Cart (MySQL)
// ============================================
async function addToCart(productId) {

    const userId = localStorage.getItem("userId");

    if (!userId) {

        alert("Please login first.");

        window.location.href = "login.html";

        return;

    }

    try {

        const response = await fetch(CART_API, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                user_id: userId,
                product_id: productId

            })

        });

        const data = await response.json();

        if (data.success) {

            showToast("🛒 Book Added Successfully");

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);

        alert("Unable to add book.");

    }

}

// ============================================
// Toast
// ============================================
function showToast(message) {

    const oldToast = document.querySelector(".toast");

    if (oldToast) {

        oldToast.remove();

    }

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 2500);

}

// ============================================
// Load Books on Startup
// ============================================
loadBooks();