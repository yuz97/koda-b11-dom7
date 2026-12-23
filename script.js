const coffee = document.querySelector(".coffee");
const tea = document.querySelector(".tea");
const empty = document.querySelector(".empty-media");

const teaWater = document.createElement("div");
teaWater.classList.add("contain-tea");
tea.appendChild(teaWater);

empty.addEventListener("click", () => {
  tea.removeChild(teaWater);
  empty.appendChild(teaWater);
});

const coffeeWater = document.createElement("div");
coffeeWater.classList.add("contain-coffee");
coffee.appendChild(coffeeWater);

tea.addEventListener("click", () => {
  coffee.removeChild(coffeeWater);
  tea.appendChild(coffeeWater);
});

coffee.addEventListener("click", () => {
  coffee.appendChild(teaWater);
  empty.removeChild(teaWater);
});
