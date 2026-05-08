function getUniqueSortedNumbers(numbers) {
  const uniqueNumbers = [...new Set(numbers)];
  return uniqueNumbers.sort((a, b) => a - b);
}
const input = [5, 3, 8, 3, 1, 5, 9, 2, 9];
const result = getUniqueSortedNumbers(input);
console.log('Исходный массив:', input);
console.log('Результат:', result); 