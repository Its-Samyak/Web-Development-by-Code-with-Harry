let arr=[1,2,3,4,5];

// console.log(arr);
// console.log(arr.length);
// console.log(typeof arr); //Arrays are objects.

// arr[0]=5;
// console.log(arr); //Arrays are Mutable.

// let str="Samyak";
// console.log(str[0]);
// str[0]='A';
// console.log(str); //Strings are Immutable.

// let x=arr.toString()
// console.log(arr.toString());
// console.log(x[1]);
// arr[0]='A'
// console.log(arr); //Doesn't changes the arr.

// console.log(arr.join(" and "));
// console.log(arr); //Doesn't changes the arr.

// console.log(arr.pop()); //retuens pop element. //pops last element.
// arr.pop();
// let x =arr.pop();
// console.log(x);
// console.log(arr); 

// console.log(arr.push(40)); //returns length of array. //push after last element.
// console.log(arr); 

// console.log(arr.shift()); //removes and returns first element.
// console.log(arr);
// console.log(arr.unshift(1)); //adds and returns element before first element.
// console.log(arr);

// console.log(delete arr[0]); // returns true and delete the element.
// console.log(delete arr[8]); // returns true.
// console.log(arr);
// console.log(arr[8]); //undefined
// console.log(arr[0]); //undefined

// let arr2=[2,4,6,8,10];
// let arr3=[1,1,1];
// console.log(arr.concat(arr2,arr3)); //returns new array.
// console.log(arr); //Doesn't change the array.

// let arr2=[8,9,0,6,3,11];
// console.log(arr2.sort()); //Returns array with ascending sorting but on the basis of first digit only.
// console.log(arr2); //Changes the string

// console.log(arr.splice(1,3)); //removes element at index 1 to 3 and returns the array of removed elements.
// console.log(arr); //changes the array
// console.log(arr.splice(0,2,22,33,44,55)); // removes element at index 0 to (2-1) and add the rest in their place. returns removed element array.
// console.log(arr);

// console.log(arr.slice(1,3)); //returns new array and removes element from index 1 to (3-1).
// console.log(arr); //Doesn't changes the array.

// console.log(arr.reverse()); //returns the reversed array and changes the array.
// console.log(arr);

// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     console.log(element);
// }

// arr.forEach((value,index,array)=>{
//     console.log(value,index,array);
// })

// let object={
//     1:"Samyak",
//     b:2,
//     c:3
// }
// for (const key in object) {
//     if (!Object.hasOwn(object, key)) continue;
//     const element = object[key];
//     console.log(key,element);
// }

// for (const element of arr) {
//     console.log(element);
// }

// let newArr=[];
// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element**2);
// }
// console.log(newArr);

// let newArr = arr.map(e=>{    //map takes function as the filter & reduce below.
//     return e**2;
// })
// console.log(newArr);

// const greaterThanThree = (element)=>{
//     if(element>3){
//         return true;
//     }
//     else{
//         return false;
//     }
// }
// console.log(arr.filter(greaterThanThree));

// const red = (a,b)=>{
//     return a*b;
// }
// console.log(arr.reduce(red));

// let strArr=Array.from("Samyak Jain");
// console.log((strArr));