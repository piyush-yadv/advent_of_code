const mode = (array, ip, a) => (a === 1 ? ip : array[ip]);

const add = (array, ip, a, b, c) => {
  const first = mode(array, ip + 1, a);
  const second = mode(array, ip + 2, b);
  const third = mode(array, ip + 3, c);

  array[third] = array[first] + array[second];
  return array;
};

const multiply = (array, ip, a, b, c) => {
  const first = mode(array, ip + 1, a);
  const second = mode(array, ip + 2, b);
  const third = mode(array, ip + 3, c);

  array[third] = array[first] * array[second];
  return array;
};

const takeInput = (array, ip, input) => {
  array[array[ip + 1]] = input.shift();
  return array;
};

const ouput = (array, ip, a) => {
  return array[mode(array, ip + 1, a)];
};

const jumpIfTrue = (array, ip, a, b) => {
  const next = mode(array, ip + 1, a);
  const secondNext = mode(array, ip + 2, b);
  return array[next] !== 0 ? array[secondNext] : ip + 3;
};

const jumpIfFalse = (array, ip, a, b) => {
  const next = mode(array, ip + 1, a);
  const secondNext = mode(array, ip + 2, b);
  return array[next] === 0 ? array[secondNext] : ip + 3;
};

const lessThan = (array, ip, a, b, c) => {
  const first = mode(array, ip + 1, a);
  const second = mode(array, ip + 2, b);
  const third = mode(array, ip + 3, c);

  array[third] = array[first] < array[second] ? 1 : 0;
  return array;
};

const equalto = (array, ip, a, b, c) => {
  const first = mode(array, ip + 1, a);
  const second = mode(array, ip + 2, b);
  const third = mode(array, ip + 3, c);

  array[third] = array[first] === array[second] ? 1 : 0;
  return array;
};

const decode = (intcode, ...input) => {
  let array = [...intcode];
  let ip = 0;

  let outputSignal = input[1];
  console.log("signal", outputSignal);

  while (ip <= array.length) {
    const ipCode = String(array[ip]).padStart(5, "0");
    const [c, b, a, d, e] = ipCode.split("").map(Number);

    switch (d * 10 + e) {
      case 1:
        array = add(array, ip, a, b, c);
        ip += 4;
        break;

      case 2:
        array = multiply(array, ip, a, b, c);
        ip += 4;
        break;

      case 3:
        array = takeInput(array, ip, input);
        ip += 2;
        break;

      case 4:
        console.log(ouput(array, ip, a));

        outputSignal = ouput(array, ip, a);
        ip += 2;
        break;

      case 5:
        ip = jumpIfTrue(array, ip, a, b);
        break;

      case 6:
        ip = jumpIfFalse(array, ip, a, b);
        break;

      case 7:
        array = lessThan(array, ip, a, b, c);
        ip += 4;
        break;

      case 8:
        array = equalto(array, ip, a, b, c);
        ip += 4;
        break;

      case 99:
        console.log("halted", outputSignal);
        return { array, output: outputSignal };

      default:
        console.log("something went wrong");
        return { array, output: outputSignal };
    }
  }
};

// const intCode = [
//   3, 8, 1001, 8, 10, 8, 105, 1, 0, 0, 21, 38, 47, 64, 89, 110, 191, 272, 353,
//   434, 99999, 3, 9, 101, 4, 9, 9, 102, 3, 9, 9, 101, 5, 9, 9, 4, 9, 99, 3, 9,
//   1002, 9, 5, 9, 4, 9, 99, 3, 9, 101, 2, 9, 9, 102, 5, 9, 9, 1001, 9, 5, 9, 4,
//   9, 99, 3, 9, 1001, 9, 5, 9, 102, 4, 9, 9, 1001, 9, 5, 9, 1002, 9, 2, 9, 1001,
//   9, 3, 9, 4, 9, 99, 3, 9, 102, 2, 9, 9, 101, 4, 9, 9, 1002, 9, 4, 9, 1001, 9,
//   4, 9, 4, 9, 99, 3, 9, 101, 1, 9, 9, 4, 9, 3, 9, 101, 1, 9, 9, 4, 9, 3, 9,
//   1002, 9, 2, 9, 4, 9, 3, 9, 102, 2, 9, 9, 4, 9, 3, 9, 101, 2, 9, 9, 4, 9, 3, 9,
//   101, 1, 9, 9, 4, 9, 3, 9, 1001, 9, 2, 9, 4, 9, 3, 9, 102, 2, 9, 9, 4, 9, 3, 9,
//   1001, 9, 1, 9, 4, 9, 3, 9, 101, 2, 9, 9, 4, 9, 99, 3, 9, 101, 2, 9, 9, 4, 9,
//   3, 9, 1002, 9, 2, 9, 4, 9, 3, 9, 102, 2, 9, 9, 4, 9, 3, 9, 101, 2, 9, 9, 4, 9,
//   3, 9, 1002, 9, 2, 9, 4, 9, 3, 9, 101, 2, 9, 9, 4, 9, 3, 9, 1002, 9, 2, 9, 4,
//   9, 3, 9, 101, 2, 9, 9, 4, 9, 3, 9, 1001, 9, 2, 9, 4, 9, 3, 9, 102, 2, 9, 9, 4,
//   9, 99, 3, 9, 1001, 9, 2, 9, 4, 9, 3, 9, 1001, 9, 2, 9, 4, 9, 3, 9, 101, 1, 9,
//   9, 4, 9, 3, 9, 1001, 9, 1, 9, 4, 9, 3, 9, 1001, 9, 1, 9, 4, 9, 3, 9, 1002, 9,
//   2, 9, 4, 9, 3, 9, 102, 2, 9, 9, 4, 9, 3, 9, 1002, 9, 2, 9, 4, 9, 3, 9, 101, 1,
//   9, 9, 4, 9, 3, 9, 101, 1, 9, 9, 4, 9, 99, 3, 9, 102, 2, 9, 9, 4, 9, 3, 9,
//   1001, 9, 1, 9, 4, 9, 3, 9, 1001, 9, 1, 9, 4, 9, 3, 9, 1002, 9, 2, 9, 4, 9, 3,
//   9, 102, 2, 9, 9, 4, 9, 3, 9, 1001, 9, 1, 9, 4, 9, 3, 9, 1001, 9, 2, 9, 4, 9,
//   3, 9, 102, 2, 9, 9, 4, 9, 3, 9, 1001, 9, 1, 9, 4, 9, 3, 9, 1002, 9, 2, 9, 4,
//   9, 99, 3, 9, 101, 1, 9, 9, 4, 9, 3, 9, 102, 2, 9, 9, 4, 9, 3, 9, 1001, 9, 2,
//   9, 4, 9, 3, 9, 1001, 9, 2, 9, 4, 9, 3, 9, 102, 2, 9, 9, 4, 9, 3, 9, 102, 2, 9,
//   9, 4, 9, 3, 9, 1001, 9, 2, 9, 4, 9, 3, 9, 1002, 9, 2, 9, 4, 9, 3, 9, 1002, 9,
//   2, 9, 4, 9, 3, 9, 1002, 9, 2, 9, 4, 9, 99,
// ];

const intCode = [
  3, 26, 1001, 26, -4, 26, 3, 27, 1002, 27, 2, 27, 1, 27, 26, 27, 4, 27, 1001,
  28, -1, 28, 1005, 28, 6, 99, 0, 0, 5,
];

// const intCode = [
//   3, 52, 1001, 52, -5, 52, 3, 53, 1, 52, 56, 54, 1007, 54, 5, 55, 1005, 55, 26,
//   1001, 54, -5, 54, 1105, 1, 12, 1, 53, 54, 53, 1008, 54, 0, 55, 1001, 55, 1,
//   55, 2, 53, 55, 53, 4, 53, 1001, 56, -1, 56, 1005, 56, 6, 99, 0, 0, 0, 0, 10,
// ];

const amplifier = (intCode, input, signal) => {
  // console.log(decode(intCode, input, signal).output);

  return decode(intCode, input, signal).output;
};

const getSignal = (intCode, input) => {
  const [a, b, c, d, e] = input;

  let i = 0;
  let signal = 0;
  while (i < 1) {
    const OP1 = amplifier(intCode, a, signal);
    const OP2 = amplifier(intCode, b, OP1);
    const OP3 = amplifier(intCode, c, OP2);
    const OP4 = amplifier(intCode, d, OP3);
    signal = amplifier(intCode, e, OP4);

    console.log(signal);

    i++;
  }

  return signal;
};

console.log(getSignal(intCode, [9, 8, 7, 6, 5]));
// console.log(getSignal(intCode, [9, 7, 8, 5, 6]));

// const isValid = (combination) =>
//   combination.includes(0) &&
//   combination.includes(1) &&
//   combination.includes(2) &&
//   combination.includes(3) &&
//   combination.includes(4);

// const getThrusters = (intCode) => {
//   const thrusters = [];

//   for (let i = 1234; i <= 43210; i++) {
//     const combination = String(i).padStart(5, 0).split("").map(Number);
//     if (isValid(combination)) thrusters.push(getSignal(intCode, combination));
//   }

//   return thrusters;
// };

// const thrusters = getThrusters(intCode);
// console.log(Math.max(...thrusters));
