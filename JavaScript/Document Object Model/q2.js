let choice = true;
while(choice){
   let age = prompt("Enter age : ");
if(age>=18){
    alert("You can Drive!");
}
else{
    alert("You cannot Drive!");
}
choice = confirm("Do you wanna restart?");
}