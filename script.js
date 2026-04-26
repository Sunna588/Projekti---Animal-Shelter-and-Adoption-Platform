let animals = [
    {
        name: "Max",
        type: "Dog",
        img: "https://images.unsplash.com/photo-1552053831-71594a27632d",
        adopted: false
    },
    {
        name: "Rocky",
        type: "Dog",
        img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        adopted: false
    },
    {
        name: "Bella",
        type: "Dog",
        img: "https://images.unsplash.com/photo-1507146426996-ef05306b995a",
        adopted: false
    },
    {
        name: "Luna",
        type: "Cat",
        img: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
        adopted: false
    },
    {
        name: "Milo",
        type: "Cat",
        img: "https://images.unsplash.com/photo-1595433562696-7b9b0c63b4c7",
        adopted: false
    },
    {
        name: "Kitty",
        type: "Cat",
        img: "https://images.unsplash.com/photo-1574158622682-e40e69881006",
        adopted: false
    }
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function displayAnimals(list) {
    let container = document.getElementById("animals");
    if (!container) return;

    container.innerHTML = "";

    list.forEach((animal, index) => {
        container.innerHTML += `
            <div class="card">
                <img src="${animal.img}">
                <h3>${animal.name}</h3>
                <p>${animal.type}</p>

                <button onclick="apply(${index})" class="${animal.adopted ? 'adopted' : ''}">
                    ${animal.adopted ? 'Adopted' : 'Adopt'}
                </button>

                <button onclick="toggleFavorite('${animal.name}')"
                    class="${favorites.includes(animal.name) ? 'favorite' : ''}">
                    ❤️
                </button>
            </div>
        `;
    });
}

function filterAnimals() {
    let value = document.getElementById("filter").value;
    let filtered = animals;

    if (value !== "all") {
        filtered = animals.filter(a => a.type === value);
    }

    displayAnimals(filtered);
}

function searchAnimals() {
    let text = document.getElementById("search").value.toLowerCase();

    let filtered = animals.filter(a =>
        a.name.toLowerCase().includes(text)
    );

    displayAnimals(filtered);
}

function apply(index) {
    animals[index].adopted = true;
    displayAnimals(animals);
}

function toggleFavorite(name) {
    if (favorites.includes(name)) {
        favorites = favorites.filter(f => f !== name);
    } else {
        favorites.push(name);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayAnimals(animals);
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("message");

    if (user.length < 3 || pass.length < 3) {
        msg.innerText = "Minimum 3 characters!";
        return;
    }

    if (user === "admin" && pass === "1234") {
        msg.innerText = "Login successful ✅";
    } else {
        msg.innerText = "Wrong credentials ❌";
    }
}

window.onload = () => {
    if (document.getElementById("animals")) {
        displayAnimals(animals);
    }
};