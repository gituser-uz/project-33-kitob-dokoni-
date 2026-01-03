const books = document.getElementById("books");
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");

let count = 0;
let total = 0;

for (let i = 1; i <= 25; i++) {
    let price = 50000;

    books.innerHTML += `
        <div class="card">
            <img src="https://picsum.photos/200/300?random=${i}">
            <h3>Kitob ${i}</h3>
            <p>${price} so‘m</p>
            <button onclick="addToCart(${price})">Qo‘shish</button>
        </div>
    `;
}

function addToCart(price) {
    count++;
    total += price;

    countEl.innerText = count;
    totalEl.innerText = total;
}

function clearCart() {
    count = 0;
    total = 0;
    countEl.innerText = 0;
    totalEl.innerText = 0;
}

function submitCart() {
    if (count === 0) {
        alert("Savatcha bo‘sh");
    } else {
        alert(
            "Buyurtma jo‘natildi!\n" +
            "Kitoblar soni: " + count + "\n" +
            "Jami: " + total + " so‘m"
        );
    }
}
