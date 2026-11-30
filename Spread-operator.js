//1. adding new objects without  using spread operator-
// let obj1 = {
//     name: "hero",
//     age: 21
// };

// // Creating a new object
// let newobj = {
//     name: obj1.name,
//     age: obj1.age,
//     gender: "male",
//     vill: "hyd"
// };

// console.log(obj1);
// console.log(newobj);

//spread operator with boolean
// let a = true;

// console.log([...a]); //wont work in bool in spread operator directly(Boolean values are not iterable in JavaScript.)

//Put the Boolean value inside an array first.
// let c = true;

// console.log(...[c]);//work 

// //2.
// let b=false;
// console.log(...[b]);

//__________________________________________________________________________________________________________________________//

// //using spread operator with string
// //A string contains individual characters. The spread operator separates those characters.
// //1.copying a string in another array.
// let str = "JavaScript";

// let arr = [...str];

// console.log(arr);

// //2.Convert string into an array
// let string = "Python";

// let array = [...string];

// console.log(array);

// //3.Merge two strings
// let a = "Hello";
// let b = "World";

// let c = [...a, ...b];

// console.log(c);

// //4.Add a new character between strings
// let d = "Hello";
// let A = "World";

// let M = [...a, " ", ...b];

// console.log(c);

// //5.Reverse a string
// let string1 = "Hello";

// let array1 = [...str];

// let rev = arr.reverse();

// console.log(rev.join(""));

//6.Find the number of characters
// let str = "JavaScript";

// let arr = [...str];

// console.log(arr.length);

//7.Remove Duplicate Characters
// let str = "programming";

// let arr = [...new Set(str)];

// console.log(arr);


//8.Find the first and last characters
// let str = "JavaScript";

// let arr = [...str];

// console.log(arr[0]);
// console.log(arr[arr.length - 1]);


//9.Convert uppercase and lowercase characters into an array
// let str = "Hello";

// let arr = [...str];

// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i].toUpperCase());
// }

//10.Add a space between two strings
// let a = "Good";
// let b = "Morning";

// let arr = [...a, " ", ...b];

// console.log(arr);

//11.Find vowels in a string
// let str = "education";

// let arr = [...str];
// let vowels = [];

// for (let i = 0; i < arr.length; i++) {
//     if (
//         arr[i] === "a" ||
//         arr[i] === "e" ||
//         arr[i] === "i" ||
//         arr[i] === "o" ||
//         arr[i] === "u"
//     ) {
//         vowels[vowels.length] = arr[i];
//     }
// }

// console.log(vowels);
