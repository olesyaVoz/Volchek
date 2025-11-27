const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalIngredients = document.getElementById("modal-ingredients");
const modalClose = document.querySelector(".modal-close");

// Клик на кнопку "Подробнее"
document.querySelectorAll(".card-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation(); // чтобы не срабатывал клик на карточку целиком
    const card = btn.closest(".card"); // ближайшая карточка
    modalImg.src = card.dataset.img;
    modalImg.alt = card.dataset.title;
    modalTitle.textContent = card.dataset.title;
    modalPrice.textContent = card.dataset.price;
    modalIngredients.textContent = card.dataset.ingredients;
    modal.style.display = "flex";
  });
});

// Закрытие
modalClose.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});
