let n = prompt("Enter a number : ");


// BY FOR LOOP
let fact=1;
for(let i=n;i>=1;i--){
    fact*=i;
}
console.log(fact);
alert("Factorial of "+n+" is "+fact);


// BY REDUCE (ALSO FOR LOOP)
// if(n!=0){
//     let arr = [];
//     for (let i = 1; i <= n; i++) {
//         arr.push(i);
//     }
//     let fact = 1;
//     console.log(arr.reduce((a, b) => {
//         return a * b;
//     }))
// }
// else{
//     console.log(1);
// }