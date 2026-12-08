
// TASK 2: Create an array containing five student objects

let students = [

    {
        studentId: "2026-001",
        name: "John Cruz",
        course: "BSIT",
        yearLevel: "1st Year"
    },

    {
        studentId: "2026-002",
        name: "Mark Santos",
        course: "BSBA",
        yearLevel: "2nd Year"
    },

    {
        studentId: "2026-003",
        name: "Anna Reyes",
        course: "BSIT",
        yearLevel: "1st Year"
    },

    {
        studentId: "2026-004",
        name: "Peter Garcia",
        course: "BSED",
        yearLevel: "3rd Year"
    },

    {
        studentId: "2026-005",
        name: "Maria Lopez",
        course: "BSIT",
        yearLevel: "2nd Year"
    }

];


// Find the HTML elements

const studentTable = document.getElementById("studentTable");

const studentForm = document.getElementById("studentForm");

const studentIdInput = document.getElementById("studentId");

const studentNameInput = document.getElementById("studentName");

const courseInput = document.getElementById("course");

const yearLevelInput = document.getElementById("yearLevel");


// TASK 3: Create a function to display student records

function renderTable(list) {

    // Clear the old table records

    studentTable.innerHTML = "";


    // Check if the list is empty

    if (list.length === 0) {

        let row = document.createElement("tr");

        let cell = document.createElement("td");

        cell.textContent = "No student records found.";

        cell.colSpan = 5;

        row.appendChild(cell);

        studentTable.appendChild(row);

    } else {

        // Display every student in the array

        for (let i = 0; i < list.length; i++) {

            let student = list[i];

            let row = document.createElement("tr");


            // Create the Student ID cell

            let idCell = document.createElement("td");

            idCell.textContent = student.studentId;


            // Create the Student Name cell

            let nameCell = document.createElement("td");

            nameCell.textContent = student.name;


            // Create the Course cell

            let courseCell = document.createElement("td");

            courseCell.textContent = student.course;


            // Create the Year Level cell

            let yearCell = document.createElement("td");

            yearCell.textContent = student.yearLevel;


            // Create the Actions cell

            let actionCell = document.createElement("td");


            // Create the Edit button

            let editButton = document.createElement("button");

            editButton.textContent = "Edit";

            editButton.className = "edit-button";


            // Create the Remove button

            let removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.className = "remove-button";


            // TASK 5: Edit one student record

            editButton.addEventListener("click", function() {

                let newCourse = prompt("Enter the new course:", student.course);

                if (newCourse !== null && newCourse.trim() !== "") {

                    student.course = newCourse;

                    renderTable(students);

                }

            });


            // TASK 6: Remove a student record

            removeButton.addEventListener("click", function() {

                students.splice(i, 1);

                renderTable(students);

            });


            // Add the buttons to the Actions cell

            actionCell.appendChild(editButton);

            actionCell.appendChild(removeButton);


            // Add all cells to the row

            row.appendChild(idCell);

            row.appendChild(nameCell);

            row.appendChild(courseCell);

            row.appendChild(yearCell);

            row.appendChild(actionCell);


            // Add the row to the table

            studentTable.appendChild(row);

        }

    }

}


// TASK 4: Add a new student using the form

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Get the information entered by the user

    let newStudentId = studentIdInput.value;

    let newStudentName = studentNameInput.value;

    let newCourse = courseInput.value;

    let newYearLevel = yearLevelInput.value;


    // Create a new student object

    let newStudent = {

        studentId: newStudentId,

        name: newStudentName,

        course: newCourse,

        yearLevel: newYearLevel

    };


    // Add the new student to the array

    students.push(newStudent);


    // Display the updated student records

    renderTable(students);


    // Clear the form after adding

    studentForm.reset();

});


// Display the student records when the page opens

renderTable(students);
