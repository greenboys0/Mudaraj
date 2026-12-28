const category = document.getElementById("category");
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");
const book = document.getElementById("book");
const message = document.getElementById("message");

function updateTotal() {
  const price = Number(category.value);
  const count = Math.max(1, Math.min(10, Number(quantity.value) || 1));
  total.textContent = price * count;
}

category.addEventListener("change", updateTotal);
quantity.addEventListener("input", updateTotal);

book.addEventListener("click", function () {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    message.textContent = "عمر الاسم ورقم الهاتف من فضلك.";
    return;
  }

  message.textContent =
    "تم تسجيل طلبك التجريبي. سنتواصل معك قريباً.";
});

updateTotal();
