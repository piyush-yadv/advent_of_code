const add = (array, ip) => {
  array[array[ip + 3]] = array[array[ip + 1]] + array[array[ip + 2]];
  return array;
};

const multiply = (array, ip) => {
  array[array[ip + 3]] = array[array[ip + 1]] * array[array[ip + 2]];
  return array;
};

const decode = (array) => {
  let ip = 0;
  while (ip <= array.length) {
    switch (array[ip]) {
      case 1:
        array = add(array, ip);
        ip += 4;
        break;

      case 2:
        array = multiply(array, ip);
        ip += 4;
        break;

      case 99:
        return array;

      default:
        console.log("something went wrong");
        return array;
    }
  }
};

const array = [
  1, 0, 0, 3, 1, 1, 2, 3, 1, 3, 4, 3, 1, 5, 0, 3, 2, 6, 1, 19, 1, 19, 5, 23, 2,
  10, 23, 27, 2, 27, 13, 31, 1, 10, 31, 35, 1, 35, 9, 39, 2, 39, 13, 43, 1, 43,
  5, 47, 1, 47, 6, 51, 2, 6, 51, 55, 1, 5, 55, 59, 2, 9, 59, 63, 2, 6, 63, 67,
  1, 13, 67, 71, 1, 9, 71, 75, 2, 13, 75, 79, 1, 79, 10, 83, 2, 83, 9, 87, 1, 5,
  87, 91, 2, 91, 6, 95, 2, 13, 95, 99, 1, 99, 5, 103, 1, 103, 2, 107, 1, 107,
  10, 0, 99, 2, 0, 14, 0,
];

for (let i = 0; i < 100; i++) {
  for (let j = 0; j < 100; j++) {
    const newMemory = [...array];
    newMemory[1] = i;
    newMemory[2] = j;

    if (decode(newMemory)[0] === 19690720) {
      console.log([i, j]);
    }
  }
}
