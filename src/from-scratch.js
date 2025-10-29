// Create callback functions for Higher-Order Functions:
const logEachValue = (values) => {
  values.forEach((value, index) => {
    console.log(`Value: ${value}, index: ${index}.`);
  });
};
const makePeopleHappy = (people) => {
  people.forEach((person) => {
    person.isHappy = true;
  });
};

const getEvenNumbers = (numbers) => {
  return numbers.filter((number) => number % 2 === 0);
};

const doubleEveryNumber = (double) => {
  return double.map((num) => num * 2)
};

const convertToBooleans = (boo) => {
  return boo.map((value) => Boolean(value));
};
// Create your own Higher Order Functions:
const myForEach = (list, action) => {
  list.forEach((item) => {
    action(item);
  });
};

const myMap = (array, transform) => {
  return array.map((value) => transform(value));
};

const myFilter = (array, test) => {
  return array.filter((value) => test(value));
};

const myFind = (array, test) => {
  return array.find((value) => test(value));
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
