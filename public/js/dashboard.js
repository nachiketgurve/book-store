const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

async function loadUsers() {

    const response = await fetch("http://localhost:3000/users", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    const table = document.getElementById("usersTable");

    table.innerHTML = "";

    document.getElementById("userCount").innerText = data.users.length;

    data.users.forEach(user => {

        table.innerHTML += `
        <tr>

        <td>${user.id}</td>

        <td>${user.fullname}</td>

        <td>${user.email}</td>

        <td>

        <button>Edit</button>

        <button onclick="deleteUser(${user.id})">

        Delete

        </button>

        </td>

        </tr>
        `;

    });

}

async function deleteUser(id){

    if(!confirm("Delete this user?")) return;

    await fetch(`http://localhost:3000/users/${id}`,{

        method:"DELETE",

        headers:{
            Authorization:`Bearer ${token}`
        }

    });

    loadUsers();

}

document.getElementById("logout").onclick=()=>{

localStorage.removeItem("token");

window.location.href="login.html";

};

loadUsers();