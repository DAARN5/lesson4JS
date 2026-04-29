// /*cautarea prietenului dupa nume*/

// const friends = [
//   { name: "Ross", online: false },
//   { name: "Joey", online: true },
//   { name: "Chandler", online: false },
//   { name: "Phoebe", online: true },
//   { name: "Monica", online: true },
//   { name: "Rachel", online: false },
// ];

// function findByName (arr, userName) {
//     for(const item of arr) {
//         if(item.name === userName)
//             return item;
//     }
// }

// console.log(findByName(friends, "Joey"));


//////* primesc numele la toti proetenii*****///////



// function getAllNames(arr) { // defineste functia getAllNames, care primeste ca parametru un array numit arr
//     const names = []; // creeaza un array gol numit names, unde vor fi adaugate numele

//     for(const lalala of arr) { // parcurge fiecare element din array-ul arr; lalala reprezinta pe rand fiecare obiect
//         names.push(lalala.name); // adauga in array-ul names valoarea proprietatii name din obiectul curent
//     } // se incheie bucla for...of

//     return names; // returneaza array-ul final cu toate numele extrase
// } // se incheie functia

// console.log(getAllNames(friends)); // apeleaza functia cu array-ul friends si afiseaza rezultatul in consola


/****************  primesc doar prietenii care sunt online   **************/


// function getOnline(arr) {
//     const online = [];
//     for(const item of arr) {
//         if(item.online) {
//             online.push(item);
//         }
//     }
//     return online;
// }



// console.log(getOnline(friends));

// const stones = [
//   { name: "Смарагд", price: 1300, quantity: 4 },
//   { name: "Диамант", price: 2700, quantity: 3 },
//   { name: "Сапфір", price: 400, quantity: 7 },
//   { name: "Щебінь", price: 200, quantity: 2 },
// ];

// function calcTotalPrice(stones, stoneName) {
//     let sum = 0;

//     for(const item of stones) {
//         if(item.name === stoneName) {
//             sum += item.quantity * item.price;
//         }
//     }
//     return sum;
// }

// console.log(calcTotalPrice(stones, 'Сапфір'));


//////* Object****///////

// const playlist = {
//   name: "playlist",
//   rating: 5,
//   tracks: ["track-1", "track-2", "track-3"],
//   changeName(newName) {
//     const lalala = "totototo";
//     // const this = playlist;
//     // console.log(this);
//     this.name = newName;
//   },
//   addTrack(newTrack) {
//     this.tracks.push(newTrack);
//   },
//   updateRating(newRating) {
//     this.rating = newRating;
//   }
// }

// playlist.changeName("tototo");
// playlist.addTrack("track-4");
// playlist.updateRating(3);

// console.log(playlist.getName());


/************operator spread si rest */


// 1. Spread operator

// Spread „desface” un array, un obiect sau alte elemente în părțile lor individuale.

// Exemplu cu array
// const numere = [1, 2, 3];
// console.log(...numere); 
// // 1 2 3

// Aici, array-ul este „desfăcut”.

// Exemplu la copiere / combinare
// const a = [1, 2];
// const b = [3, 4];

// const toate = [...a, ...b];
// console.log(toate); 
// // [1, 2, 3, 4]
// Exemplu cu obiecte
// const user = { nume: "Ana", varsta: 25 };
// const copie = { ...user };

// console.log(copie);
// // { nume: "Ana", varsta: 25 }
// 2. Rest operator

// Rest „adună la un loc” mai multe valori și le pune într-un array sau obiect.

// Exemplu în funcție
// function suma(...numere) {
//   return numere;
// }

// console.log(suma(1, 2, 3, 4));
// // [1, 2, 3, 4]

// Aici, toate argumentele sunt strânse în numere.

// Exemplu la destructurare
// const [primul, ...restul] = [10, 20, 30, 40];

// console.log(primul); // 10
// console.log(restul); // [20, 30, 40]
// Cum le ții minte ușor
// spread = desface
// rest = adună ce rămâne
// Diferența pe scurt
// // SPREAD
// const arr = [1, 2, 3];
// console.log(...arr); // 1 2 3

// // REST
// function test(...args) {
//   console.log(args); // [1, 2, 3]
// }
// test(1, 2, 3);
// Regula simplă

// Dacă ...:

// desface valori → e spread
// strânge valori → e rest


/*
 * Метод створює та повертає об'єкт транзакції.
 * Приймає суму та тип транзакції.
 */
createTransaction(amount, type) {};


/*
 * Метод, що відповідає за додавання суми до балансу.
 * Приймає суму транзакції.
 * Викликає createTransaction для створення об'єкта транзакції
 * і після чого додає його до історії транзакцій
 */
deposit(amount) {};


/*
 * Метод, що відповідає за зняття суми з балансу.
 * Приймає суму транзакції.
 * Викликає createTransaction для створення об'єкта транзакції
 * після чого додає його до історії транзакцій.
 *
 * Якщо amount більше ніж поточний баланс, виводь повідомлення
 * про те, що зняття такої суми не можливе, недостатньо коштів.
 */
withdraw(amount) {};


/*
 * Метод повертає поточний баланс
 */
getBalance() {};

/*
 * Метод шукає та повертає об'єкт транзакції по id
 */
getTransactionDetails(id) {};


/*
 * Метод повертає кількість коштів
 * певного типу транзакції з усієї історії транзакцій
 */
getTransactionTotal(type) {},































