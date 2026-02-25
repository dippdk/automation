//параметри: width і height
function calculateArea(width, height) {
  return width * height;
}

const area1 = calculateArea(5, 10);
console.log("Function declaration:", area1);

const calculateAreaExpression = function (width, height) {
  return width * height;
};

const area2 = calculateAreaExpression(5, 10);
console.log("Function expression:", area2);

const calculateAreaArrow = (width, height) => {
  return width * height;
};

const area3 = calculateAreaArrow(5, 10);
console.log("Arrow function:", area3);