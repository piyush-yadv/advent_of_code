const range = { from: 271973, to: 785961 };

const isInAscendingOrder = (digits) => {
  for (let i = 1; i < digits.length; i++) {
    if (digits[i] < digits[i - 1]) return false;
  }
  return true;
};

const areTwoAdjacentSame = (digits) => {
  const freq = {};

  for (let i = 0; i < digits.length; i++) {
    digits[i] in freq ? freq[digits[i]]++ : (freq[digits[i]] = 1);
  }

  return Object.values(freq).includes(2);
};

const isNumberMatchedWithRules = (number) => {
  const digits = String(number).split("").map(Number);
  return isInAscendingOrder(digits) && areTwoAdjacentSame(digits);
};

const findAllPossiblePasswords = ({ from, to }) => {
  let count = 0;

  for (let i = from; i <= to; i++) {
    if (isNumberMatchedWithRules(i)) count++;
  }

  return count;
};

// console.log(findAllPossiblePasswords(range));

const name = prompt("Name:");
console.log(name);
