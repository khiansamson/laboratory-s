
/* ==================================
   PART 1: LOOP-TRACING WORKSHEET
   ================================== */

// Snippet 1: FOR LOOP
// Code:
// for (let i = 1; i <= 3; i++) {  
//     console.log(i);
// }
//
// Trace:
// i = 1 -> prints 1
// i = 2 -> prints 2
// i = 3 -> prints 3
// i = 4 -> condition is false
// Answer: 1, 2, 3


// Snippet 2: WHILE LOOP
// Code:
// let x = 2;
// while (x <= 4) {
//     console.log(x);
//     x++;
// }
//
// Trace:
// x = 2 -> prints 2, then x becomes 3
// x = 3 -> prints 3, then x becomes 4
// x = 4 -> prints 4, then x becomes 5
// x = 5 -> condition is false
// Answer: 2, 3, 4


// Snippet 3: DO...WHILE LOOP
// Code:
// let number = 1;
// do {
//     console.log(number);
//     number++;
// } while (number <= 3);
//
// Trace:
// number = 1 -> prints 1
// number = 2 -> prints 2
// number = 3 -> prints 3
// number = 4 -> condition is false
// Answer: 1, 2, 3



/* ==================================
   PART 2: FOR, WHILE, DO...WHILE
   ================================== */

// FOR LOOP
// A for loop fits when we know how many times to repeat.

let forResult = "";

for (let i = 1; i <= 5; i++) {
    forResult = forResult + i + " ";
}

document.getElementById("forOutput").textContent =
    "For Loop: " + forResult;


// WHILE LOOP
// A while loop fits when we repeat while a condition is true.

let count = 1;
let whileResult = "";

while (count <= 5) {
    whileResult = whileResult + count + " ";
    count++;
}

document.getElementById("whileOutput").textContent =
    "While Loop: " + whileResult;


// DO...WHILE LOOP
// A do...while loop fits when the code must run at least once.

let doCount = 1;
let doWhileResult = "";

do {
    doWhileResult = doWhileResult + doCount + " ";
    doCount++;
} while (doCount <= 5);

document.getElementById("doWhileOutput").textContent =
    "Do...While Loop: " + doWhileResult;



/* ==================================
   PART 3 AND 4: MULTIPLICATION TABLE
   USING A NESTED LOOP
   ================================== */

// Get the input and button from HTML.

let numberInput = document.getElementById("numberInput");
let generateButton = document.getElementById("generateButton");
let tableOutput = document.getElementById("tableOutput");

generateButton.addEventListener("click", function() {

    // Get the number entered by the user.

    let number = Number(numberInput.value);

    // Check if the user entered a valid number.

    if (numberInput.value === "") {
        tableOutput.textContent = "Please enter a number.";
        return;
    }

    // Create the HTML table.

    let table = "<table>";

    // Create the table heading.

    table = table + "<tr>";
    table = table + "<th>Multiplier</th>";
    table = table + "<th>Equation</th>";
    table = table + "<th>Answer</th>";
    table = table + "</tr>";

    // Outer loop creates each row.

    for (let i = 1; i <= 10; i++) {

        table = table + "<tr>";

        // Create the three cells using an inner loop.

        let rowData = [i, number + " x " + i, number * i];

        for (let j = 0; j < 3; j++) {

            table = table + "<td>";
            table = table + rowData[j];
            table = table + "</td>";

        }

        table = table + "</tr>";

    }

    // Close the HTML table.

    table = table + "</table>";

    // Display the table on the page.

    tableOutput.innerHTML = table;

});



/* ==================================
   PART 5: ARRAY OF STUDENT RECORDS
   ================================== */

// Create an array containing student objects.

let students = [
    {
        name: "John Cruz",
        course: "BSIT",
        year: "1st Year"
    },
    {
        name: "Anna Reyes",
        course: "BSIT",
        year: "2nd Year"
    },
    {
        name: "Mark Santos",
        course: "BSBA",
        year: "1st Year"
    },
    {
        name: "Maria Lopez",
        course: "BSED",
        year: "3rd Year"
    },
    {
        name: "Peter Garcia",
        course: "BSIT",
        year: "2nd Year"
    }
];

// Get the student list from HTML.

let studentList = document.getElementById("studentList");

// Loop through the student records.

for (let i = 0; i < students.length; i++) {

    // Create a list item.

    let listItem = document.createElement("li");

    // Put the student information inside the list item.

    listItem.textContent =
        students[i].name + " - " +
        students[i].course + " - " +
        students[i].year;

    // Add the list item to the HTML list.

    studentList.appendChild(listItem);

}



/* ==================================
   PART 6: DEBUGGING EXERCISES
   ================================== */

// DEBUGGING EXERCISE 1: INFINITE LOOP

// WRONG CODE:
// let x = 1;
// while (x <= 5) {
//     console.log(x);
// }

// Problem:
// x never increases, so the condition stays true.

// FIXED CODE:

let x = 1;
let fixedLoopResult = "";

while (x <= 5) {
    fixedLoopResult = fixedLoopResult + x + " ";
    x++;
}

document.getElementById("infiniteLoopOutput").textContent =
    "Fixed Infinite Loop: " + fixedLoopResult;


// DEBUGGING EXERCISE 2: OFF-BY-ONE ERROR

// WRONG CODE:
// for (let i = 1; i < 5; i++) {
//     console.log(i);
// }

// Problem:
// It prints 1, 2, 3, 4.
// It does not print 5.

// FIXED CODE:

let fixedOffByOneResult = "";

for (let i = 1; i <= 5; i++) {
    fixedOffByOneResult = fixedOffByOneResult + i + " ";
}

document.getElementById("offByOneOutput").textContent =
    "Fixed Off-by-One Error: " + fixedOffByOneResult;
