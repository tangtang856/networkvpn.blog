/**
 * Main Interactive JS - NetworkVPN.blog
 * Pure Vanilla JS, lightweight, instant loading
 */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const toggleBtn = document.querySelector(".mobile-toggle");
  const navMenu = document.querySelector(".nav-menu");
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      const isOpen = navMenu.classList.contains("open");
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // 1.1 Contact Dropdown Toggle for Mobile / Touch
  const contactDropdown = document.querySelector(".nav-item-dropdown");
  const contactTrigger = document.getElementById("contactDropdownTrigger");
  if (contactDropdown && contactTrigger) {
    contactTrigger.addEventListener("click", (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        contactDropdown.classList.toggle("open");
        const isExp = contactDropdown.classList.contains("open");
        contactTrigger.setAttribute("aria-expanded", isExp ? "true" : "false");
      }
    });

    document.addEventListener("click", (e) => {
      if (!contactDropdown.contains(e.target)) {
        contactDropdown.classList.remove("open");
        contactTrigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    if (questionBtn) {
      questionBtn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        // Optional: close other open items
        faqItems.forEach((other) => other.classList.remove("open"));
        if (!isOpen) {
          item.classList.add("open");
        }
      });
    }
  });

  // 3. Search Filter in Airport hub
  const searchInput = document.getElementById("airportSearchInput");
  const airportGrid = document.getElementById("airportCardsContainer");
  if (searchInput && airportGrid) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      const cards = airportGrid.querySelectorAll(".airport-card");
      cards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query)) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  // 4. Interactive Category Pill Filter & Search for 105 Blog Articles
  const blogSearchInput = document.getElementById("blogSearchInput");
  const blogCardsContainer = document.getElementById("blogCardsContainer");
  const filterPills = document.querySelectorAll(".filter-pill");

  let currentCategory = "all";
  let currentSearchQuery = "";

  function filterBlogPosts() {
    if (!blogCardsContainer) return;
    const cards = blogCardsContainer.querySelectorAll(".article-list-item");
    cards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category") || "";
      const text = card.textContent.toLowerCase();

      const matchCategory = currentCategory === "all" || cardCategory.includes(currentCategory);
      const matchSearch = !currentSearchQuery || text.includes(currentSearchQuery);

      if (matchCategory && matchSearch) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  }

  if (filterPills.length > 0) {
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        filterPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        currentCategory = pill.getAttribute("data-category") || "all";
        filterBlogPosts();
      });
    });
  }

  if (blogSearchInput) {
    blogSearchInput.addEventListener("input", (e) => {
      currentSearchQuery = e.target.value.toLowerCase().trim();
      filterBlogPosts();
    });
  }
});
