const users = [
  { name: 'Алексей', age: 25 },
  { name: 'Мария', age: 16 },
  { name: 'Иван', age: 30 },
  { name: 'Ольга', age: 17 },
  { name: 'Пётр', age: 18 }
];
const adults = users.filter(user => user.age >= 18);
console.log('Совершеннолетние пользователи:', adults);
const adultNames = adults.map(user => user.name);
console.log('Имена совершеннолетних:', adultNames);