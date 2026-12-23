const coffee = document.querySelector(".coffee");
const tea = document.querySelector(".tea");
const empty = document.querySelector(".empty-media");
let container = null;

const teaWater = document.createElement("div");
teaWater.classList.add("contain-tea");
tea.appendChild(teaWater);

const coffeeWater = document.createElement("div");
coffeeWater.classList.add("contain-coffee");
coffee.appendChild(coffeeWater);

const emptyGlass = document.createElement("div");
empty.appendChild(emptyGlass);

empty.addEventListener("click", () => {
  if (container !== null) {
    empty.appendChild(container);
    container = null;
  }
});

tea.addEventListener("click", () => {
  if (container === null && tea.contains(teaWater)) {
    container = teaWater;
    tea.removeChild(container);
  } else if (container !== null && !tea.contains(teaWater)) {
    tea.appendChild(container);
    container = null;
  }
});

coffee.addEventListener("click", () => {
  if (container === null && coffee.contains(coffeeWater)) {
    container = coffeeWater;
    coffee.removeChild(container);
  } else if (container !== null && !coffee.contains(coffeeWater)) {
    coffee.appendChild(container);
    container = null;
  }
});
