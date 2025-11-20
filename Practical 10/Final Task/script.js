let products = []; 

fetch("products.json")
.then(res => res.json())
.then(data => {
    products = data;
    populateCategoryDropdown(data);
    renderTable(data, document.querySelector("#fetchTable tbody"));
    console.log("Fetch API: Total Products Displayed =", data.length);
})
.catch(err => console.error("Error loading JSON:", err));

$(document).ready(function () {
$.getJSON("products.json", function (data) {
    renderTable(data, document.querySelector("#jqueryTable tbody"));
    console.log("$.getJSON: Total Products Displayed =", data.length);
});
});

function renderTable(data, tbody) {
tbody.innerHTML = "";
data.forEach(prod => {
    const row = document.createElement("tr");
    if (prod.stock < 5) row.classList.add("low-stock");
    row.innerHTML = `
    <td>${prod.id}</td>
    <td>${prod.name}</td>
    <td>${prod.category}</td>
    <td>${prod.price}</td>
    <td>${prod.stock}</td>
    `;
    tbody.appendChild(row);
});
console.log("Displayed Items:", data.length);
}

function populateCategoryDropdown(data) {
const categories = [...new Set(data.map(p => p.category))];
const select = document.getElementById("categoryFilter");
categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
});
}

document.getElementById("categoryFilter").addEventListener("change", () => {
filterAndSearch();
});

document.getElementById("searchBox").addEventListener("input", () => {
filterAndSearch();
});

function filterAndSearch() {
let selectedCategory = document.getElementById("categoryFilter").value;
let searchQuery = document.getElementById("searchBox").value.toLowerCase();

let filtered = products.filter(p => {
    const matchesCategory =
    selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
});

renderTable(filtered, document.querySelector("#fetchTable tbody"));
}