// Повертає всіх користувачів, у яких у friends є friendName
const getUsersWithFriend = (users, friendName) =>
  users.filter(user => user.friends.includes(friendName));

// Дані для перевірки:
const allUsers = [
  {
    name: 'Moore Hensley',
    friends: ['Sharron Pace'],
  },
  {
    name: 'Sharlene Bush',
    friends: ['Briana Decker', 'Sharron Pace'],
  },
  {
    name: 'Ross Vazquez',
    friends: ['Marilyn Mcintosh', 'Padilla Garrison', 'Naomi Buckner'],
  },
  {
    name: 'Elma Head',
    friends: ['Goldie Gentry', 'Aisha Tran'],
  },
  {
    name: 'Carey Barr',
    friends: ['Jordan Sampson', 'Eddie Strong'],
  },
  {
    name: 'Blackburn Dotson',
    friends: ['Jacklyn Lucas', 'Linda Chapman'],
  },
  {
    name: 'Sheree Anthony',
    friends: ['Goldie Gentry', 'Briana Decker'],
  },
];

console.log(getUsersWithFriend(allUsers, 'Briana Decker'));
// очікуваний масив з Sharlene Bush і Sheree Anthony

console.log(getUsersWithFriend(allUsers, 'Goldie Gentry'));
// очікуваний масив з Elma Head і Sheree Anthony

console.log(getUsersWithFriend(allUsers, 'Adrian Cross')); // []