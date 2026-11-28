const books = [
  { title: "The Midnight Library", author: "Matt Haig", price: 16.99, category: "Fiction", cover: "cover-one", coverTitle: "THE MIDNIGHT<br>LIBRARY", subtitle: "BETWEEN LIFE AND POSSIBILITY" },
  { title: "The House in the Cerulean Sea", author: "TJ Klune", price: 18.5, category: "Fiction", cover: "cover-two", coverTitle: "THE HOUSE IN<br>THE CERULEAN SEA", subtitle: "A NOVEL" },
  { title: "A Brief History of Time", author: "Stephen Hawking", price: 15.0, category: "Science", cover: "cover-three", coverTitle: "A BRIEF HISTORY<br>OF TIME", subtitle: "FROM THE BIG BANG TO BLACK HOLES" },
  { title: "The Hidden Life of Trees", author: "Peter Wohlleben", price: 17.25, category: "Science", cover: "cover-four", coverTitle: "THE HIDDEN<br>LIFE OF TREES", subtitle: "WHAT THEY FEEL AND HOW THEY COMMUNICATE" },
  { title: "The Age of AI", author: "Henry A. Kissinger et al.", price: 21.0, category: "Technology", cover: "cover-five", coverTitle: "THE AGE<br>OF AI", subtitle: "AND OUR HUMAN FUTURE" },
  { title: "The Coming Wave", author: "Mustafa Suleyman", price: 19.99, category: "Technology", cover: "cover-six", coverTitle: "THE COMING<br>WAVE", subtitle: "TECHNOLOGY AND OUR FUTURE" },
  { title: "Becoming", author: "Michelle Obama", price: 20.0, category: "Biography", cover: "cover-seven", coverTitle: "BECOMING", subtitle: "MICHELLE OBAMA" },
  { title: "Educated", author: "Tara Westover", price: 17.75, category: "Biography", cover: "cover-eight", coverTitle: "EDUCATED", subtitle: "A MEMOIR" }
];

const bookGrid = document.querySelector("#book-grid");
const searchInput = document.querySelector("#book-search");
const filterButtons = document.querySelectorAll(".filter-button");
const noResults = document.querySelector("#no-results");
const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const cartFeedback = document.querySelector("#cart-feedback");
const navToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const navItems = document.querySelectorAll(".nav-link");
let selectedCategory = "All";
let itemCount = 0;

function renderBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const visibleBooks = books.filter((book) => {
    const matchesTitle = book.title.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
    return matchesTitle && matchesCategory;
  });

  bookGrid.innerHTML = visibleBooks.map((book) => `
    <article class="book-card">
      <div class="book-cover ${book.cover}" role="img" aria-label="Illustrated cover for ${book.title}">
        <span class="cover-decoration" aria-hidden="true"></span>
        <span class="cover-title">${book.coverTitle}<small>${book.subtitle}</small></span>
      </div>
      <div class="book-info">
        <span class="book-category">${book.category}</span>
        <h3 title="${book.title}">${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <div class="book-card-bottom">
          <span class="book-price">$${book.price.toFixed(2)}</span>
          <button class="add-button" type="button" data-book-title="${book.title}" aria-label="Add ${book.title} to cart">Add to cart +</button>
        </div>
      </div>
    </article>
  `).join("");

  noResults.hidden = visibleBooks.length > 0;
}

searchInput.addEventListener("input", renderBooks);

function setCategory(category) {
  selectedCategory = category;
  filterButtons.forEach((button) => {
    const isSelected = button.dataset.category === category;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  renderBooks();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.category));
});

document.querySelectorAll("[data-category-link]").forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.categoryLink));
});

bookGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  itemCount += 1;
  cartCount.textContent = String(itemCount);
  cartButton.setAttribute("aria-label", `Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
  cartFeedback.textContent = `${button.dataset.bookTitle} added to your cart.`;
});

cartButton.addEventListener("click", () => {
  cartFeedback.textContent = itemCount
    ? `Your cart has ${itemCount} ${itemCount === 1 ? "book" : "books"}. Checkout is not available in this demo.`
    : "Your cart is empty. Add a book you love!";
  document.querySelector("#books").scrollIntoView({ behavior: "smooth" });
});

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isOpen);
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navItems.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  });
});

if ("IntersectionObserver" in window) {
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

const form = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  formFeedback.textContent = "Thanks for your note! This demo form is ready to connect to an email service.";
  form.reset();
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
renderBooks();
