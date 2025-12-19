// Sample book data
const books = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 10.99, category: 'fiction', image: 'https://via.placeholder.com/150x200?text=The+Great+Gatsby' },
    { id: 2, title: 'Sapiens', author: 'Yuval Noah Harari', price: 14.99, category: 'non-fiction', image: 'https://via.placeholder.com/150x200?text=Sapiens' },
    { id: 3, title: 'Pride and Prejudice', author: 'Jane Austen', price: 9.99, category: 'romance', image: 'https://via.placeholder.com/150x200?text=Pride+and+Prejudice' },
    { id: 4, title: 'Dune', author: 'Frank Herbert', price: 12.99, category: 'sci-fi', image: 'https://via.placeholder.com/150x200?text=Dune' },
    { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', price: 11.99, category: 'fiction', image: 'https://via.placeholder.com/150x200?text=The+Catcher+in+the+Rye' },
    { id: 6, title: 'The Da Vinci Code', author: 'Dan Brown', price: 13.99, category: 'mystery', image: 'https://via.placeholder.com/150x200?text=The+Da+Vinci+Code' },
    { id: 7, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 10.49, category: 'fiction', image: 'https://via.placeholder.com/150x200?text=To+Kill+a+Mockingbird' },
    { id: 8, title: '1984', author: 'George Orwell', price: 11.49, category: 'fiction', image: 'https://via.placeholder.com/150x200?text=1984' }
];

let cart = [];
let currentCategory = 'all';

// DOM elements
const searchBar = document.getElementById('search-bar');
const searchBtn = document.getElementById('search-btn');
const categoryBtns = document.querySelectorAll('.category-btn');
const booksContainer = document.getElementById('books-container');
const cartBtn = document.getElementById('cart');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const loginBtn = document.getElementById('login-btn');
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const closeLogin = document.getElementById('close-login');
const closeRegister = document.getElementById('close-register');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const registerLink = document.getElementById('register-link');
const loginLink = document.getElementById('login-link');
const loginHeading = document.getElementById('login-heading');
const loginOptions = document.getElementById('login-options');
const loginOptionBtn = document.getElementById('login-option-btn');
const registerOptionBtn = document.getElementById('register-option-btn');

// Initialize the app
function init() {
    displayBooks();
    setupEventListeners();
}

// Display books based on current category and search
function displayBooks(searchTerm = '') {
    const filteredBooks = books.filter(book => {
        const matchesCategory = currentCategory === 'all' || book.category === currentCategory;
        const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              book.author.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    booksContainer.innerHTML = '';
    filteredBooks.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>by ${book.author}</p>
            <p>$${book.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" data-id="${book.id}">Add to Cart</button>
        `;
        booksContainer.appendChild(bookCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', () => {
        const searchTerm = searchBar.value;
        displayBooks(searchTerm);
    });

    searchBar.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            const searchTerm = searchBar.value;
            displayBooks(searchTerm);
        }
    });

    // Category filtering
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            displayBooks(searchBar.value);
        });
    });

    // Add to cart
    booksContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const bookId = parseInt(e.target.dataset.id);
            addToCart(bookId);
        }
    });

    // Cart toggle
    document.querySelector('a[href="#cart"]').addEventListener('click', (e) => {
        e.preventDefault();
        cartBtn.classList.toggle('hidden');
    });

    // Checkout
    checkoutBtn.addEventListener('click', () => {
        alert('Checkout functionality would be implemented here!');
    });

    // Login heading toggle
    loginHeading.addEventListener('click', () => {
        loginOptions.classList.toggle('hidden');
    });

    // Login options
    loginOptionBtn.addEventListener('click', () => {
        loginModal.classList.remove('hidden');
        loginOptions.classList.add('hidden');
    });

    registerOptionBtn.addEventListener('click', () => {
        registerModal.classList.remove('hidden');
        loginOptions.classList.add('hidden');
    });

    closeLogin.addEventListener('click', () => {
        loginModal.classList.add('hidden');
    });

    // Register modal
    registerLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.add('hidden');
        registerModal.classList.remove('hidden');
    });

    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.classList.add('hidden');
        loginModal.classList.remove('hidden');
    });

    closeRegister.addEventListener('click', () => {
        registerModal.classList.add('hidden');
    });

    // Form submissions
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        alert(`Login attempt for ${username}`);
        loginModal.classList.add('hidden');
    });

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const confirmPassword = document.getElementById('reg-confirm-password').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        alert(`Registration successful for ${username}`);
        registerModal.classList.add('hidden');
    });

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.add('hidden');
        }
        if (e.target === registerModal) {
            registerModal.classList.add('hidden');
        }
    });
}

// Add item to cart
function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    const existingItem = cart.find(item => item.id === bookId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...book, quantity: 1 });
    }

    updateCartDisplay();
}

// Update cart display
function updateCartDisplay() {
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <span>${item.title} (x${item.quantity})</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
