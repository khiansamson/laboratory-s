
// TASK 2: Create an array of subjects

let subjects = [
    "Mathematics",
    "English",
    "Programming",
    "Computer Systems",
    "Understanding the Self"
];


// TASK 2: Create an object for one student

let student = {
    name: "Prince Khian Rey Samson",
    age: 18,
    course: "BSIT",
    yearLevel: "1st Year"
};


// Find the HTML elements

const subjectList = document.getElementById("subjectList");
const studentProfile = document.getElementById("studentProfile");

const changeSubjectButton = document.getElementById("changeSubjectButton");
const updateStudentButton = document.getElementById("updateStudentButton");


// TASK 3: Display the subjects as a numbered list

function displaySubjects() {

    subjectList.innerHTML = "";

    for (let i = 0; i < subjects.length; i++) {

        let listItem = document.createElement("li");

        listItem.textContent = subjects[i];

        subjectList.appendChild(listItem);
    }
}


// TASK 3: Display the student information

function displayStudent() {

    studentProfile.innerHTML = "";

    let nameLine = document.createElement("p");
    nameLine.className = "profile-line";
    nameLine.textContent = "Name: " + student.name;

    let ageLine = document.createElement("p");
    ageLine.className = "profile-line";
    ageLine.textContent = "Age: " + student.age;

    let courseLine = document.createElement("p");
    courseLine.className = "profile-line";
    courseLine.textContent = "Course: " + student.course;

    let yearLine = document.createElement("p");
    yearLine.className = "profile-line";
    yearLine.textContent = "Year Level: " + student.yearLevel;

    studentProfile.appendChild(nameLine);
    studentProfile.appendChild(ageLine);
    studentProfile.appendChild(courseLine);
    studentProfile.appendChild(yearLine);
}


// TASK 4: Change one subject when the button is clicked

changeSubjectButton.addEventListener("click", function() {

    subjects[0] = "Science";

    displaySubjects();

});


// TASK 5: Update one student property when the button is clicked

updateStudentButton.addEventListener("click", function() {

    student.course = "Bachelor of Science in Information Technology";

    displayStudent();

});


// Display the information when the page opens

displaySubjects();
displayStudent();
