'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const account5 = {
  owner: 'Stepan Litvinov',
  movements: [350, 2000, 100, 520, -900],
  interestRate: 1,
  pin: 5555,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

const displayMovements = function (movements, sort = false) {
  containerMovements.innerHTML = '';

  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements;

  movs.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">${
          i + 1
        } ${type}</div>
        <div class="movements__value">${mov}€</div>
      </div>
    `;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calcDisplaySummary = function (acc) {
  const incomes = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${incomes}€`;

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${out}€`;

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .filter((int, i, arr) => {
      // console.log(arr);
      return int >= 1;
    })
    .reduce((acc, int) => acc + int, 0);
  labelSumInterest.textContent = `${interest}€`;
};

const CreateUserNames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};

CreateUserNames(accounts);

const updateUi = function (acc) {
  displayMovements(acc.movements);

  //dislay balance
  calcDisplayBalance(acc.movements);

  //display summary
  calcDisplaySummary(acc);
};

const calcDisplayBalance = function (movements) {
  const balance = movements.reduce((acc, move) => acc + move, 0);
  labelBalance.textContent = `${balance} EUR`;
};

calcDisplayBalance(account1.movements);

// event hendlers
let currentAccount;

btnLogin.addEventListener('click', function (event) {
  //prevent form from submitting
  event.preventDefault();
  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value,
  );
  console.log(currentAccount);

  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    // display ui
    labelWelcome.textContent = `Welcome back, ${currentAccount.owner.split(' ')[0]}`;
    containerApp.style.opacity = 100;

    //clear input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    //display movements
    updateUi(currentAccount);
  }
});

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value,
  );
  inputTransferAmount.value = inputTransferTo.value = '';

  if (amount > 0) {
    // Doing the transfer
    currentAccount.movements.push(-amount);
    receiverAcc.movements.push(amount);

    // Update UI
    updateUi(currentAccount);
  }
});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Number(inputLoanAmount.value);
  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    // add movements
    currentAccount.movements.push(amount);

    //update UI
    updateUi(currentAccount);
  }
  inputLoanAmount.value = '';
});

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  if (
    inputCloseUsername.value === currentAccount.username &&
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username,
    );
    // console.log(index);

    // delete account
    accounts.splice(index, 1);

    //hide UI
    containerApp.style.opacity = 0;
  }
  inputCloseUsername.value = inputClosePin.value = '';
});

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount.movements, !sorted);
  sorted = !sorted;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

/////////////////////////////////////////////////

/*
let arr = ['a', 'b', 'c', 'd', 'e'];

console.log(arr.slice(2));
console.log(arr.slice(2, 4));
console.log(arr.slice(-2)); // последние 2 элемента
console.log(arr.slice(1, -2));
console.log(arr.slice()); // весь массив

// SPLICE METHOD
// console.log(arr.splice(2));
arr.splice(-1); // удалить последний элемент
console.log(arr);

// reverse
const arr2 = ['j', 'i', 'h', 'g', 'f'];
console.log(arr2.reverse());
console.log(arr2);

// concat
arr = ['a', 'b', 'c', 'd', 'e'];

const letters = arr.concat(arr2);
console.log(letters);

// Join
console.log(letters.join(' - '));
*/

/*
onst arr = [23, 11, 64];
console.log(arr[0]);
console.log(arr.at(0));

// getting last array element
arr[arr.length - 1];
arr.slice(-1)[0];

arr.at(-1);

console.log('jonas'.at(1));
*/

/*
const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

//for (const movement of movements) {
for (const [i, movement] of movements.entries()) {
  if (movement > 0) {
    console.log(`Movement ${i + 1}: you deposited ${movement}`);
  } else {
    console.log(`Movement ${i + 1}: You withdrew ${Math.abs(movement)}`);
  }
}

movements.forEach(function (move, i, arr) {
  if (move > 0) {
    console.log(`Movement ${i + 1}: you deposited ${move}`);
  } else {
    console.log(`Movement ${i + 1}: You withdrew ${Math.abs(move)}`);
  }
});
*/
/*
const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

currencies.forEach(function (value, key, map) {
  console.log(`${key}: ${value}`);
});

// set
const currenciesUnique = new Set(['USD', 'GBP', 'USD', 'EUR', 'EUR']);
console.log(currenciesUnique);
currenciesUnique.forEach(function (value, key, map) {
  console.log(`${key}: ${value}`);
});
*/

/////////////////////////////////////////////////////////////////
// CHALLENGE 1
////////////////////////////////////////////////////////////////
/*
const JuliaData = [3, 5, 2, 12, 7];
const kateData = [4, 1, 15, 8, 3];

const JuliaData2 = [9, 16, 6, 8, 3];
const kateData2 = [10, 5, 6, 1, 4];

const checkDogs = function (arrJulia, arrKate) {
  const JuliaDataCorrected = arrJulia.slice(1, -2);
  const arrkate = arrKate;
  const allData = [...arrkate, ...JuliaDataCorrected];

  allData.forEach(function (dog, i, arr) {
    if (dog >= 3) {
      console.log(`Dog number ${i + 1} - is an adult`);
    } else if (dog < 3) {
      console.log(`dog number ${i + 1} - is still a puppy`);
    }
  });
  console.log(allData);
};

checkDogs(JuliaData, kateData);
checkDogs(JuliaData2, kateData2);
*/
/////////////////////////////////////////////////////////////////
//
////////////////////////////////////////////////////////////////
/*
const movementsL = [200, 450, -400, 3000, -650, -130, 70, 1300];
const eurToUsd = 1.1;

// const movementsUsd = movementsL.map(function (mov) {
//   return mov * eurToUsd;
// });

const movementsUsd = movementsL.map(mov => mov * eurToUsd);

console.log(movementsL);
console.log(movementsUsd);

const movementDescriptions = movementsL.map((mov, i, arr) => {
  if (mov > 0) {
    return `Movement ${i + 1}: you deposited ${mov}`;
  } else {
    return `Movement ${i + 1}: You withdrew ${Math.abs(mov)}`;
  }
});

console.log(movementDescriptions);
*/

/*
const movementsL = [200, 450, -400, 3000, -650, -130, 70, 1300];
const deposits = movementsL.filter(function (mov) {
  return mov > 0;
});
console.log(deposits);

const depositsfor = [];
for (const mov of movementsL) if (mov > 0) depositsfor.push(mov);
console.log(depositsfor);

const withdrawals = movementsL.filter(function (mov) {
  return mov < 0;
});

console.log(withdrawals);
*/
/*
const movementsL = [200, 450, -400, 3000, -650, -130, 70, 1300];

// accumelator -> like snowball
const balance = movementsL.reduce(function (acc, cur, i, arr) {
  return acc + cur;
}, 0); // начальное значение acc
console.log(balance);

// Maximum value
const max = movementsL.reduce((acc, mov) => {
  if (acc > mov) {
    return acc;
  } else {
    return mov;
  }
}, movementsL[0]);
console.log(max);
*/

/////////////////////////////////////////////////////////////////
// CHALLENGE 2
////////////////////////////////////////////////////////////////

/*
const juliaArr = [5, 2, 4, 1, 15, 8, 3];
const kateArr = [16, 6, 10, 5, 6, 1, 4];
const calcAverageHumanAge = function (ages) {
  const humanAges = ages.map(age => (age <= 2 ? 2 * age : 16 + age * 4));
  console.log(` just human Ages ${humanAges}`);

  const humanAgesFiltred = [];
  for (const dog of humanAges)
    if (dog > 18) {
      humanAgesFiltred.push(dog);
    }
  console.log(` filtred human Ages: ${humanAgesFiltred}`);
  const DogAcc = humanAgesFiltred.reduce(function (acc, cur, i, arr) {
    return acc + cur;
  }, 0);
  console.log(DogAcc / humanAgesFiltred.length);
  console.log(DogAcc);
};

calcAverageHumanAge(juliaArr);

calcAverageHumanAge(kateArr);
*/
/////////////////////////////////////////////////////////////////
//
////////////////////////////////////////////////////////////////
/*
const movementsL = [200, 450, -400, 3000, -650, -130, 70, 1300];
const eurToUsd = 1.1;

const totalDepositsUSD = movementsL
  .filter(mov => mov > 0)
  .map(mov => mov * eurToUsd)
  .reduce((acc, mov) => acc + mov, 0);
console.log(totalDepositsUSD);
*/

/////////////////////////////////////////////////////////////////
// CHALLENGE 3
////////////////////////////////////////////////////////////////
/*
const juliaArr = [5, 2, 4, 1, 15, 8, 3];
const kateArr = [16, 6, 10, 5, 6, 1, 4];

const calcAverageHumanAge = function (ages) {
  const humanAges = ages
    .map(age => (age <= 2 ? age * 2 : 16 + age * 4))
    .filter(age => age >= 18)
    .reduce((acc, age, i, arr) => acc + age / arr.length, 0);

  console.log(humanAges);
};

calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
calcAverageHumanAge(kateArr);
*/
/////////////////////////////////////////////////////////////////
//
////////////////////////////////////////////////////////////////
/*
const movementsL = [200, 450, -400, 3000, -650, -130, 70, 1300];

const firstWitthdrawl = movementsL.find(mov => mov < 0);
console.log(firstWitthdrawl);

console.log(accounts);
const account = accounts.find(acc => acc.owner === 'Jessica Davis');

console.log(account);
*/
/*
const movementsL = [200, 450, -400, 3000, -650, -130, 70, 1300];
console.log(movementsL);

console.log(movementsL.includes(-130));

const anuDeposits = movementsL.some(mov => mov > 0);
console.log(anuDeposits);

// Every
console.log(account4.movements.every(mov => mov > 0));
*/
/*
const arr = [[1, 2, 3], [4, 5, 6], 7, 8];
console.log(arr.flat());

const arrDeep = [[[1, 2], 3], [4, [5, 6]], 7, 8];
console.log(arrDeep.flat(2));

const accountMovements = accounts.map(acc => acc.movements);
console.log(accountMovements);
const allMovemets = accountMovements.flat();
console.log(allMovemets);

//const overalBalance = allMovemets.reduce((acc, mov) => acc + mov, 0);
const overalBalance = accounts
  .map(acc => acc.movements)
  .flat()
  .reduce((acc, mov) => acc + mov, 0);
console.log(overalBalance);
*/

/*
// Strings
const owners = ['jonas', 'zack', 'adam', 'martha'];
console.log(owners.sort());

// Number
const movementsL = [200, 450, -400, 3000, -650, -130, 70, 1300];
console.log(movementsL);

// return < 0, A, B
// return > 0, B, A
movementsL.sort((a, b) => {
  if (a > b) return 1;
  if (b > a) return -1;
});
console.log(movementsL);
*/

/*
const x = Array.from({ length: 100 }, () => Math.trunc(Math.random() * 100));
console.log(x);
// 10:50
*/

/*
// 1.
const bankDepositSum = accounts
  .flatMap(acc => acc.movements)
  .filter(mov => mov > 0)
  .reduce((acc, mov) => acc + mov, 0);
console.log(bankDepositSum);

// 2.
/*
const numDeposits1000 = accounts
  .flatMap(acc => acc.movements)
  .filter(mov => mov >= 1000).length;
console.log(numDeposits1000);
*/ /*
const numDeposits1000 = accounts
  .flatMap(acc => acc.movements)
  .reduce((count, cur) => (cur >= 1000 ? ++count : count), 0);
console.log(numDeposits1000);

// 3.
const { deposits, withdrawls } = accounts
  .flatMap(acc => acc.movements)
  .reduce(
    (sums, cur) => {
      // cur > 0 ? (sums.deposits += cur) : (sums.withdrawls += cur);

      sums[cur > 0 ? 'deposits' : 'withdrawls'] += cur;
      return sums;
    },
    { deposits: 0, withdrawls: 0 },
  );

console.log(deposits, withdrawls);

// 4.
const conertTitleCase = function (title) {
  const exprections = ['a', 'an', 'the', 'but', 'or', 'on', 'in', 'with'];

  const titleCase = title
    .toLowerCase()
    .split(' ')
    .map(word =>
      exprections.includes(word) ? word : word[0].toUpperCase() + word.slice(1),
    )
    .join(' ');
  return titleCase;
};

console.log(conertTitleCase('this is a nice title'));
console.log(conertTitleCase('this is a LONG title but not too long'));
console.log(conertTitleCase('and here is anither title with an EXAMPLE'));
*/

/////////////////////////////////////////////////////////////////
// CHALLENGE 4
////////////////////////////////////////////////////////////////
/*
const dogs = [
  { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] }, // 284
  { weight: 8, curFood: 200, owners: ['Matilda'] }, // 133
  { weight: 13, curFood: 275, owners: ['Sarah', 'John'] }, // 191
  { weight: 32, curFood: 340, owners: ['Michael'] }, // 376
];

// 1.
dogs.forEach(function (move, i, arr) {
  dogs[i].recomendedFood = Math.trunc(dogs[i].weight ** 0.75 * 28);
});
console.log(dogs);

//2
const sarahDog = dogs.find(name => name.owners.includes('Sarah'));
console.log(
  sarahDog.curFood > sarahDog.recomendedFood
    ? 'she is fat'
    : 'she is tiny bitch',
);

// 3
/*
dogs.ownersEatToMuch = [];
dogs.ownersEatToLittle = [];

dogs.forEach(function (move, i, arr) {
  if (dogs[i].curFood > dogs[i].recomendedFood) {
    dogs.ownersEatToMuch.push(...dogs[i].owners);
  } else {
    dogs.ownersEatToLittle.push(...dogs[i].owners);
  }
});
*/
/*
const ownersEatToMuch = dogs
  .filter(dog => dog.curFood > dog.recomendedFood)
  .flatMap(dog => dog.owners);

const ownersEatToLittle = dogs
  .filter(dog => dog.curFood < dog.recomendedFood)
  .flatMap(dog => dog.owners);
console.log(ownersEatToLittle);

// 4
console.log(`${ownersEatToLittle.join(' and ')} dogs eat to litle`);
console.log(`${ownersEatToMuch.join(' and ')} dogs eat to much`);

//5
const str5 = dogs.some(dogs => dogs.curFood === dogs.recomendedFood);
console.log(str5);

// 6
const str6 = dogs.some(
  dogs =>
    dogs.curFood > dogs.recomendedFood * 0.9 &&
    dogs.curFood < dogs.recomendedFood * 1.1,
);
console.log(str6);

// 7
const [goodDogs] = dogs.filter(
  dogs =>
    dogs.curFood > dogs.recomendedFood * 0.9 &&
    dogs.curFood < dogs.recomendedFood * 1.1,
);

const goodDogs2 = goodDogs.owners;
console.log(goodDogs2);

//8
const [...dogs2] = [...dogs];

dogs2.sort((a, b) => {
  if (a.recomendedFood > b.recomendedFood) return 1;
  if (b.recomendedFood > a.recomendedFood) return -1;
});
console.log(dogs2);
*/
////////////////////////// практика //////////////////////////////////
// DATA STRUCTURES
const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

///////////////////////////////////////////////////// challenge 1/////////////////////////
// 1.
const [players1] = [game.players[0]];
const [players2] = [game.players[1]];
console.log(players1);
console.log(players2);

// 2.
const [gk, ...fieldPlayers] = players1;
console.log(gk, fieldPlayers);

// 3.
const allPlayers = [...players1, ...players2];
console.log(allPlayers);

// 4.
players1.push('Thiago', 'Coutinho', 'Perisic');
console.log(players1);

// 5.
const {
  odds: { team1, x: draw, team2 },
} = game;
console.log(team1, draw, team2);

// 6.
const printGoals = function (...names) {
  console.log(`${names.length} goals was scored`);
};

printGoals('Davies', 'Muller', 'Lewandowski', 'kimmich');
printGoals(...game.scored);
console.log(
  '***********************CHALLENGE 2 GETTING STARTED*******************************',
);
///////////////////////////////////////////////////// challenge 2/////////////////////////

// 1.
game.scored.forEach(function (goal, i, arr) {
  console.log(`Goal ${i + 1}: ${goal}`);
});

// 2.
let avgSum = 0;
Object.values(game.odds).forEach(function (odd, i, arr) {
  avgSum = odd + avgSum;
});

const avgOdd = avgSum / Object.values(game.odds).length;
console.log(avgOdd);

// 3.
for (let [team, odds] of Object.entries(game.odds)) {
  const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
  console.log(`odd of victory ${teamStr}: ${odds}`);
}

// 4.
// scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],

const scorers = {};
for (const player of game.scored) {
  scorers[player] ? scorers[player]++ : (scorers[player] = 1);
}

console.log(
  '***********************CHALLENGE 3 GETTING STARTED*******************************',
);
///////////////////////////////////////////////////// challenge 3/////////////////////////
const gameEvents = new Map([
  [17, '⚽ GOAL'],
  [36, '🔁 Substitution'],
  [47, '⚽ GOAL'],
  [61, '🔁 Substitution'],
  [64, '🔶 Yellow card'],
  [69, '🔴 Red card'],
  [70, '🔁 Substitution'],
  [72, '🔁 Substitution'],
  [76, '⚽ GOAL'],
  [80, '⚽ GOAL'],
  [92, '🔶 Yellow card'],
]);

// 1.
const events = [...new Set(gameEvents.values())];
console.log(events);

// 2.
gameEvents.delete(64);
console.log(gameEvents);

// 3.
let allTime = 0;
for (const [time, event] of gameEvents) allTime = allTime + time;
console.log(allTime);
console.log(gameEvents.size);

// A CLOSER LOOK AT FUNCTIONS
console.log(
  '///////// A CLOSER LOOK AT FUNCTIONS//////////////////////////////',
);
const poll = {
  question: 'What is your favourite programming language?',
  options: ['0: JavaScript', '1: Python', '2: Rust', '3: C++'],
  answers: [0, 0, 0, 0],
};

// 1.
/*
let userAnswer = function () {
  poll.registerNewAnswer = Number(
    prompt(
      `${poll.question} \n${poll.options.join(', \n')} \nchoose the one option`,
    ),
  );
  console.log(poll.registerNewAnswer);
  if (
    poll.registerNewAnswer < poll.options.length &&
    poll.registerNewAnswer !== ''
  ) {
    poll.answers[poll.registerNewAnswer]++;
    console.log(poll.answers);
  } else {
    prompt('choose the right option');
  }
};
userAnswer();
*/
// WORKING WITH ARRAYS
console.log('///////// WORKING WITH ARRAYS //////////////////////////////');
///////////////////////////////////////////////////// challenge 1/////////////////////////

const juliaArr = [3, 5, 2, 12, 7];
const kateArr = [4, 1, 15, 8, 3];

const juliaArr2 = [9, 16, 6, 8, 3];
const kateArr2 = [10, 5, 6, 1, 4];

const juliaNew = juliaArr.slice(2);
console.log(juliaNew);

const checkDogs = function (arr1, arr2) {
  const allDogs = [...arr1, ...arr2];
  console.log(allDogs);
  allDogs.forEach(function (dog, i, arr) {
    if (dog >= 3) {
      console.log(`dog number ${i + 1} - is adult, and is ${dog} years old !`);
    } else if (dog < 3) {
      console.log(
        `dog number ${i + 1} - is still a puppy, she ${dog} years old`,
      );
    }
  });
};

checkDogs(juliaArr2, kateArr2);

///////////////////////////////////////////////////// challenge 2/////////////////////////

const dogAges = [5, 2, 4, 1, 15, 8, 3];
const dogAges2 = [16, 6, 10, 5, 6, 1, 4];
const humanAges = [];

const calcAverageHumanAges = function (ages) {
  ages.forEach(function (dog, i, arr) {
    if (dog <= 2) {
      humanAges.push(dog * 2);
    } else if (dog > 2) {
      humanAges.push(dog * 4 + 16);
    }
  });
  console.log(humanAges);
};

calcAverageHumanAges(dogAges2);

const humanAgesFiltred = humanAges.filter(dog => dog > 18);
console.log(humanAgesFiltred);

const humanAgesFiltredSum = humanAgesFiltred.reduce((acc, dog) => acc + dog);
console.log(humanAgesFiltredSum);

const avgHumanAges = humanAgesFiltredSum / humanAgesFiltred.length;
console.log(avgHumanAges);
