let number=50;
if(number%6==0){
    console.log(number+" is divisible by both 2 and 3.")
}
else if(number%3==0){
    console.log(number+" is divisible by both 3 only")
}
else if(number%2==0){
    console.log(number+" is divisible by both 2 only")
}
else{
    console.log(number+" is neither divisible by 2 nor divisible by 3.")
}