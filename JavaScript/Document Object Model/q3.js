let choice = true;
while (choice) {
    let age = prompt("Enter age : ");

    if (age >= 0) {
        if (age >= 18) {
            alert("You can Drive!");
        }
        else {
            alert("You cannot Drive!");
        }
    }
    else {
        console.error("Negative Age Found!");
    }

    choice = confirm("Do you wanna restart?");
}