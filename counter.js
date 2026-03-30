const addElement = document.querySelector(".add");
const minusElement = document.querySelector(".minus");
let showMessage = document.querySelector(".number");

let number = 0;

addElement.addEventListener("click", () => {
  number++;
  showMessage.textContent = number;
});

minusElement.addEventListener("click", () => {
  number--;
  showMessage.textContent = number;
});
