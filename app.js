const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        brand: "Sony",
        price: 4500,
        category: "Electronics",
        rating: 4.5,
        stock: 12,
        image: "https://picsum.photos/200?1",
        description: "High quality wireless headphones with noise cancellation."
    },

    {
        id: 2,
        name: "Gaming Mouse",
        brand: "Logitech",
        price: 1200,
        category: "Electronics",
        rating: 4.3,
        stock: 20,
        image: "https://picsum.photos/200?2",
        description: "RGB gaming mouse with high precision sensor."
    },

    {
        id: 3,
        name: "Mechanical Keyboard",
        brand: "Redragon",
        price: 3500,
        category: "Electronics",
        rating: 4.6,
        stock: 10,
        image: "https://picsum.photos/200?3",
        description: "Mechanical keyboard with customizable RGB lights."
    },

    {
        id: 4,
        name: "Smart Watch",
        brand: "Xiaomi",
        price: 5200,
        category: "Electronics",
        rating: 4.2,
        stock: 15,
        image: "https://picsum.photos/200?4",
        description: "Fitness tracking smart watch with heart rate monitor."
    },

    {
        id: 5,
        name: "Backpack",
        brand: "American Tourister",
        price: 1800,
        category: "Fashion",
        rating: 4.4,
        stock: 30,
        image: "https://picsum.photos/200?5",
        description: "Durable backpack suitable for travel and daily use."
    },

    {
        id: 6,
        name: "Running Shoes",
        brand: "Nike",
        price: 6500,
        category: "Fashion",
        rating: 4.7,
        stock: 8,
        image: "https://picsum.photos/200?6",
        description: "Comfortable running shoes designed for long distance."
    },

    {
        id: 7,
        name: "T-Shirt",
        brand: "H&M",
        price: 900,
        category: "Fashion",
        rating: 4.1,
        stock: 40,
        image: "https://picsum.photos/200?7",
        description: "Cotton casual t-shirt for everyday wear."
    },

    {
        id: 8,
        name: "Bluetooth Speaker",
        brand: "JBL",
        price: 3000,
        category: "Electronics",
        rating: 4.6,
        stock: 14,
        image: "https://picsum.photos/200?8",
        description: "Portable speaker with powerful bass."
    },

    {
        id: 9,
        name: "Laptop Stand",
        brand: "Ugreen",
        price: 1500,
        category: "Accessories",
        rating: 4.3,
        stock: 18,
        image: "https://picsum.photos/200?9",
        description: "Adjustable laptop stand for better posture."
    },

    {
        id: 10,
        name: "Water Bottle",
        brand: "Tupperware",
        price: 600,
        category: "Home",
        rating: 4.0,
        stock: 25,
        image: "https://picsum.photos/200?10",
        description: "Reusable BPA free water bottle."
    }

];

//HTML datas
const productContainer = document.querySelector("#productContainer");
const cartItems = document.querySelector("#cartItems");
const totalPrice = document.querySelector("#totalPrice");
const cartCount = document.querySelector("#cartCount")
const tg = document.querySelector(".cart")


let cart = [];


// show function

const show = (data) => {
    productContainer.innerHTML = data.map(items => {
        const { name, price, category, rating, stock, id, image, description } = items;
        return `
        <div class="product-card">
            <img src="${image}" alt="${name}">
            <h2>${name}</h2>
            <p>${description}</p>
            <div class="price">${price} Tk</div>
            <button onclick="addToCart(${id})">Add to Cart</button>
        </div>
        `
    }).join("");
}

show(products);

const addToCart = (id) => {
    let slected = products.find(items => items.id === id);
    cart.push(slected);
    displayCart();
    displayTotal();
    let message = `আপানার ${slected.name}টি কার্ডে এড করা হয়েছে`
    showToast(message);
};
const displayTotal = () => {
    let total = cart.reduce((sum, items) => sum + items.price, 0)
    cartCount.innerHTML = cart.length;
    totalPrice.innerHTML = total;
}

const displayCart = () => {
    cartItems.innerHTML = cart.map((items, index) => {
        const { name, price, category, rating, stock, id, image, description } = items;
        
        return `
        <li>
            <img src="${image}" alt="${name}">
            <p>${name} - <span>${price} টাকা</span></p>
            <button class="delete-btn" onclick="removeFromCart(${index})">&#128465;</button>
        </li>
`
    }).join("");
};

const removeFromCart = (index) => {
    cart.splice(index, 1);
    displayCart();
    displayTotal();
};

const toggleCart = () => {
    if (tg.classList.contains('hidden')) {
        tg.classList.remove("hidden");
    }
    else{
        tg.classList.add("hidden");
    }
};

const showToast = (message) => {
    const toast = document.querySelector("#toast-container");
    const div = document.createElement("div");
    div.classList.add("toast-alert");
    toast.appendChild(div);
    div.innerHTML = message;

    setTimeout(() => {
        div.remove();
    }, 3000);
}