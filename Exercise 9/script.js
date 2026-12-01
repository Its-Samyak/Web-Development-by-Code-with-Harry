sum=(a,b)=>{
    alert("Result : "+(a+b));
}
diff=(a,b)=>{
    alert("Result : "+(a-b));
}
mul=(a,b)=>{
    alert("Result : "+(a*b));
}
div=(a,b)=>{
    alert("Result : "+(a/b));
}

let x,y,operator;
x=Number(prompt("Enter first number : "));
operator=prompt("Enter operator : ");
y=Number(prompt("Enter second number : "));
let chance = Math.floor(Math.random()*10)+1;
if(chance==1){
    if(operator=='+'){
        diff(x,y);
    }
    else if(operator=='-'){
        div(x,y);
    }
    else if(operator=='*'){
        sum(x,y);
    }
    else if(operator=='/'){
        Math.pow(x,y);
    }
    else{
        alert("Wrong Operator!");
    }
}
else{
    if(operator=='+'){
        sum(x,y);
    }
    else if(operator=='-'){
        diff(x,y);
    }
    else if(operator=='*'){
        mul(x,y);
    }
    else if(operator=='/'){
        div(x,y);
    }
    else{
        alert("Wrong Operator!");
    }
}