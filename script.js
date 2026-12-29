const coffee = $(".coffee");
const tea = $(".tea");
const empty = $(".empty-media");
let container = null;

const teaWater = $("<div></div>");
teaWater.addClass("contain-tea");
tea.append(teaWater);

const coffeeWater = $("<div></div>");
coffeeWater.addClass("contain-coffee");
coffee.append(coffeeWater);

const emptyGlass = $("<div></div>");
empty.append(emptyGlass);

empty.on("click", function () {
  if (container !== null) {
    empty.append(container);
    container = null;
  }
});

tea.on("click", function () {
  if (container === null && $.contains(this, teaWater[0])) {
    container = teaWater;
    $(container).remove();
  } else if (container !== null && $(this).children().length === 0) {
    tea.append(container);
    container = null;
  }
});

coffee.on("click", function () {
  if (container === null && $.contains(this, coffeeWater[0])) {
    container = coffeeWater;
    $(container).remove();
  } else if (container !== null && $(this).children().length === 0) {
    coffee.append(container);
    container = null;
  }
});
