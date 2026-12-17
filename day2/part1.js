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
