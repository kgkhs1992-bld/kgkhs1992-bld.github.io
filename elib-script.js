
document.addEventListener("DOMContentLoaded", function () {

  const searchInput = document.getElementById("bookSearch");
  const searchButton = document.getElementById("searchButton");
  const clearButton = document.getElementById("clearSearch");
  const categoryButtons = document.querySelectorAll(".category-card");
  const bookCards = document.querySelectorAll(".book-card");
  const emptyMessage = document.getElementById("emptyMessage");

  let selectedCategory = "All Books";

  function filterBooks() {

    const searchText = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    bookCards.forEach(function (book) {

      const title = book.innerText.toLowerCase();
      const category = book.dataset.category || "";

      const matchesSearch = title.includes(searchText);

      const matchesCategory =
        selectedCategory === "All Books" ||
        category === selectedCategory;

      if (matchesSearch && matchesCategory) {
        book.style.display = "";
        visibleCount++;
      } else {
        book.style.display = "none";
      }

    });

    emptyMessage.hidden = visibleCount !== 0;
  }

  searchButton.addEventListener("click", filterBooks);

  searchInput.addEventListener("input", filterBooks);

  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      filterBooks();
    }
  });

  categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      selectedCategory = button.dataset.category;

      categoryButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      filterBooks();

    });

  });

  clearButton.addEventListener("click", function () {

    searchInput.value = "";
    selectedCategory = "All Books";

    categoryButtons.forEach(function (button) {
      button.classList.remove("active");
    });

    filterBooks();

  });

  filterBooks();

});
