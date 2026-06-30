const form = document.getElementById("signupForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("http://localhost:3000/auth/signup", {

            method: "POST",

            headers: {

                "Content-Type":"application/json"

            },

            body: JSON.stringify({

                fullname,
                email,
                password

            })

        });

        const data = await response.json();

        if(data.success){

            alert("Account Created Successfully!");

            window.location.href="login.html";

        }else{

            alert(data.message);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

});