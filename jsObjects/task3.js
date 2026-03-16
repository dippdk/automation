const car1 = {
  brand: "Nissan",
  model: "Altima",
  year: 2017,
};

const car2 = {
  brand: "KIA",
  model: "Soul",
  owner: 2013,
};

const car3 = {...car1, ...car2};

console.log(car3);