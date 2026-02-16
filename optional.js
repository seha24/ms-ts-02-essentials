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
var input1 = null;
var didProvidelnput1 = input1 || false;
console.log('---1---', didProvidelnput1);
var input2 = '';
var didProvidelnput2 = input2 || false;
console.log('---2---', didProvidelnput2);
var input3 = null;
var didProvidelnput3 = input3 !== null && input3 !== void 0 ? input3 : false;
console.log('---3---', didProvidelnput3);
var input4 = '';
var didProvidelnput4 = input4 !== null && input4 !== void 0 ? input4 : false;
console.log('---4---', didProvidelnput4);
var input5 = 0;
var didProvidelnput5 = input5 !== null && input5 !== void 0 ? input5 : false;
console.log('---5---', didProvidelnput5);
