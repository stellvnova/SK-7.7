function calculate(a, b, operator) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return a / b;
    default:
      return NaN;
  }
}
const contextObj = {
  a: 100,
  b: 200,
  operator: '-'
};
const argsArray = [2, 3, '+'];
const result = calculate.apply(contextObj, argsArray);
console.log(`Результат: ${result}`);