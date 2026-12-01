const obj={
    name:"Samyak",
}
obj.name=24;
console.log(obj);
//yes it can hold a number later irrespective of the fact that it is a const object. The const keyword only prevents reassignment of the variable itself, but it does not make the object immutable. You can still modify the properties of the object.

