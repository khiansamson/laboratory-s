
// TASK 1: Create an array of student records

let students = [

    {
        studentId: "2026-001",
        name: "John Cruz",
        age: 18,
        course: "BSIT",
        yearLevel: "1st Year"
    },

    {
        studentId: "2026-002",
        name: "Mark Santos",
        age: 20,
        course: "BSBA",
        yearLevel: "2nd Year"
    },

    {
        studentId: "2026-003",
        name: "Anna Reyes",
        age: 19,
        course: "BSIT",
        yearLevel: "1st Year"
    },

    {
        studentId: "2026-004",
        name: "Peter Garcia",
        age: 21,
        course: "BSED",
        yearLevel: "3rd Year"
    },

    {
        studentId: "2026-005",
        name: "Maria Lopez",
        age: 18,
        course: "BSIT",
        yearLevel: "2nd Year"
    }

];


// Find the HTML elements

const studentTable = document.getElementById("studentTable");

const studentForm = document.getElementById("studentForm");

const studentIdInput = document.getElementById("studentId");

const studentNameInput = document.getElementById("studentName");

const ageInput = document.getElementById("age");

const courseInput = document.getElementById("course");

const yearLevelInput = document.getElementById("yearLevel");

const searchNameInput = document.getElementById("searchName");

const searchButton = document.getElementById("searchButton");

const showAllButton = document.getElementById("showAllButton");

const ascendingButton = document.getElementById("ascendingButton");

const descendingButton = document.getElementById("descendingButton");

const alphabeticalButton = document.getElementById("alphabeticalButton");


// TASK 1: Function to display student records

function renderTable(list) {

    // Clear the old records

    studentTable.innerHTML = "";


    // Check if there are no records

    if (list.length === 0) {

        let row = document.createElement("tr");

        let cell = document.createElement("td");

        cell.textContent = "No student records found.";

        cell.colSpan = 6;

        row.appendChild(cell);

        studentTable.appendChild(row);

    } else {

        // Display each student

        for (let i = 0; i < list.length; i++) {

            let student = list[i];

            let row = document.createElement("tr");


            // Student ID

            let idCell = document.createElement("td");

            idCell.textContent = student.studentId;


            // Student Name

            let nameCell = document.createElement("td");

            nameCell.textContent = student.name;


            // Age

            let ageCell = document.createElement("td");

            ageCell.textContent = student.age;


            // Course

            let courseCell = document.createElement("td");

            courseCell.textContent = student.course;


            // Year Level

            let yearCell = document.createElement("td");

            yearCell.textContent = student.yearLevel;


            // Action button

            let actionCell = document.createElement("td");

            let removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.className = "remove-button";


            // TASK 3: Remove a student using findIndex and splice

            removeButton.addEventListener("click", function() {

                let studentIndex = students.findIndex(function(item) {

                    return item.studentId === student.studentId;

                });

                if (studentIndex !== -1) {

                    students.splice(studentIndex, 1);

                    renderTable(students);

                }

            });


            // Add the Remove button to the cell

            actionCell.appendChild(removeButton);


            // Add all cells to the row

            row.appendChild(idCell);

            row.appendChild(nameCell);

            row.appendChild(ageCell);

            row.appendChild(courseCell);

            row.appendChild(yearCell);

            row.appendChild(actionCell);


            // Add the row to the table

            studentTable.appendChild(row);

        }

    }

}


// TASK 2: Add a new student

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Get the values from the form

    let newStudentId = studentIdInput.value;

    let newStudentName = studentNameInput.value;

    let newAge = Number(ageInput.value);

    let newCourse = courseInput.value;

    let newYearLevel = yearLevelInput.value;


    // Create a new student object

    let newStudent = {

        studentId: newStudentId,

        name: newStudentName,

        age: newAge,

        course: newCourse,

        yearLevel: newYearLevel

    };


    // Add the new student to the array

    students.push(newStudent);


    // Display the updated records

    renderTable(students);


    // Clear the form

    studentForm.reset();

});


// TASK 4: Search student by name

searchButton.addEventListener("click", function() {

    let searchText = searchNameInput.value.toLowerCase();

    let foundStudents = [];


    // Check every student name

    for (let i = 0; i < students.length; i++) {

        let studentName = students[i].name.toLowerCase();

        if (studentName.includes(searchText)) {

            foundStudents.push(students[i]);

        }

    }


    // Display the search results

    renderTable(foundStudents);

});


// Show all student records

showAllButton.addEventListener("click", function() {

    searchNameInput.value = "";

    renderTable(students);

});


// TASK 5: Sort ages from lowest to highest

ascendingButton.addEventListener("click", function() {

    students.sort(function(a, b) {

        return a.age - b.age;

    });

    renderTable(students);

});


// TASK 5: Sort ages from highest to lowest

descendingButton.addEventListener("click", function() {

    students.sort(function(a, b) {

        return b.age - a.age;

    });

    renderTable(students);

});


// TASK 5: Sort names alphabetically

alphabeticalButton.addEventListener("click", function() {

    students.sort(function(a, b) {

        if (a.name < b.name) {

            return -1;

        }

        if (a.name > b.name) {

            return 1;

        }

        return 0;

    });

    renderTable(students);

});


// Display all records when the page opens

renderTable(students);
