const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    try {

        const response = await fetch("http://localhost:3000/auth/login", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                email,
                password

            })

        });

        const data = await response.json();

        if (data.success) {

            localStorage.setItem("token", data.token);


localStorage.setItem("userId", data.user.id);
localStorage.setItem("fullname", data.user.fullname);
localStorage.setItem("email", data.user.email);

            alert("Login Successful!");

            window.location.href = "dashboard.html";

        } else {

            alert(data.message);

        }

    } catch (error) {

        alert("Server Error");

        console.error(error);

    }

});