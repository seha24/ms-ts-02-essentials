//----------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------
//------------------------------------ 38. Optional Values & TypeScript
// function generateError(msg?: string) {
//   throw new Error(msg);
// }

// generateError();
// generateError('error occurred!');

// type User = {
//   name: string;
//   age: number;
//   role?: 'Admin' | 'Guest';
// };

//----------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------
//------------------------------------ 39. Nullish Coalescing

let input1 = null;
const didProvidelnput1 = input1 || false;
console.log('---1---', didProvidelnput1);

let input2 = '';
const didProvidelnput2 = input2 || false; //falsy or null or undefined -> right side
console.log('---2---', didProvidelnput2);

let input3 = null;
const didProvidelnput3 = input3 ?? false; // left-side-input3 is it null or undefined -> if yes right-side
console.log('---3---', didProvidelnput3);

let input4 = ''; //falsy
const didProvidelnput4 = input4 ?? false;
console.log('---4---', didProvidelnput4);

let input5 = 0; // falsy
const didProvidelnput5 = input5 ?? false;
console.log('---5---', didProvidelnput5);
