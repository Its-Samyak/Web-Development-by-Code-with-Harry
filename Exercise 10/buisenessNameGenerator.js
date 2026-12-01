function generator(a,b,c){
    let rand=Math.floor(Math.random() * (3)) + 1;
    if(rand==1){
        return a;
    }
    else if(rand==2){
        return b;
    }
    else{
        return c;
    }
}
let adjectives=generator("Crazy","Amazing","Fire");
let shopName=generator("Engine","Foods","Garments");
let anotherWord=generator("Bros","Limited","Hub");
console.log(adjectives+" "+shopName+" "+anotherWord)