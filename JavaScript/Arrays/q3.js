let arr=[1,2,3,4,5,6,7,8,9,10,11,20,21,30,32,60,78];
let filteredArray=arr.filter(e=>{
    if(e%10==0){
        return true;
    }
    else{
        return false;
    }
})
console.log(filteredArray);