// If-Else Conditions
console.log("If-Else condition example");

let number = 7;

if (number > 0) { 
    console.log(number)
} else if (number < 0) { 
    console.log(number)
} else {
    console.log(number)
}

// Switch Statement
console.log("Switch statement example");

let day = 3
switch (day) {
    case 1:
        console.log("Sunday")
        break;
    case 2:
        console.log("Monday")
        break;
    case 3:
        console.log("Tuesday")
        break;
    case 4:
        console.log("Wednesday")
        break;
    case 5:
        console.log("Thursday")
        break;
    case 6:
        console.log("Friday")
        break;
    case 7:
        console.log("Saturday")
        break;
    // 
}

// For loop
console.log("For loop example");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// While Loop
console.log("While Loop Example");

let i = 1;
 
while (i <= 5) { 
    i++;
    console.log("i = " + i);
}

// Do... While Loop
console.log("Do... While loop example");

let j = 1; 
 
do {
    j++;
    console.log("j is now at " + j);
} while (j <= 5);

// Control Flow with break and continue
console.log("Control flow example")

for (var d = 1; d <= 5; d++) {
    if (d === 3) {
        console.log("Break");
        break;
}
console.log("d = " + d);
}

for (var d = 1; d <= 5; d++) {
    if (d === 3) {
        console.log("Skip");
        continue;
}
console.log("d = " + d);
}

// Scope and context

let globalVar = ("I'm global!");
 
function scopeExample() {
    let localVar = ("I'm local!");
    console.log("Say Hi! Global variable: HI! " + globalVar);
    console.log("Say Hi! Local variable: HI! " + localVar);
}

scopeExample();