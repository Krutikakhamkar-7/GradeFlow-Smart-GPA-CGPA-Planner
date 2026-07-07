const addBtn = document.getElementById("addSubjectBtn");
const calculateBtn = document.getElementById("calculateBtn");
const table = document.getElementById("subjectTable");

let subjects = [];

// Add Subject

addBtn.addEventListener("click", () => {

    const subject = document.getElementById("subject").value.trim();
    const credits = Number(document.getElementById("credits").value);

    const gradeSelect = document.getElementById("grade");
    const grade = Number(gradeSelect.value);
    const gradeText = gradeSelect.options[gradeSelect.selectedIndex].text;

    if (
        subject === "" ||
        credits <= 0 ||
        gradeSelect.value === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    subjects.push({
        subject,
        credits,
        grade,
        gradeText
    });

    displaySubjects();
    saveData();
    document.getElementById("subject").value = "";
    document.getElementById("credits").value = "";
    gradeSelect.value = "";

    });

// Display Subjects

function displaySubjects() {

    table.innerHTML = "";

    subjects.forEach((item, index) => {

        table.innerHTML += `
        <tr>
            <td>${item.subject}</td>
            <td>${item.credits}</td>
            <td>${item.gradeText}</td>
            <td>${item.credits * item.grade}</td>
            <td>
                <button class="delete-btn"
                onclick="deleteSubject(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

}

// Delete Subject

function deleteSubject(index) {

    subjects.splice(index, 1);

    displaySubjects();

    if(subjects.length === 0){
        document.getElementById("gpaResult").innerText = "0.00";
        document.getElementById("currentGPA").innerText = "0.00";
        document.getElementById("totalCredits").innerText = "0";
    }

    saveData();

}

// Calculate GPA

calculateBtn.addEventListener("click", () => {

    if (subjects.length === 0) {
        alert("Please add at least one subject.");
        return;
    }

    let totalCredits = 0;
    let totalPoints = 0;

    subjects.forEach(item => {

        totalCredits += item.credits;
        totalPoints += item.credits * item.grade;

    });

    const gpa = (totalPoints / totalCredits).toFixed(2);

    document.getElementById("gpaResult").innerText = gpa;
    document.getElementById("currentGPA").innerText = gpa;
    document.getElementById("totalCredits").innerText = totalCredits;
    saveData();

});
// ================= CGPA ================= //

const semesterBtn = document.getElementById("addSemesterBtn");
const calculateCGPABtn = document.getElementById("calculateCGPABtn");
const semesterTable = document.getElementById("semesterTable");

let semesters = [];

// Add Semester

semesterBtn.addEventListener("click", () => {

    const gpa = Number(document.getElementById("semesterGPA").value);

    if (gpa <= 0 || gpa > 10) {

        alert("Enter a valid GPA between 0 and 10");

        return;

    }

    semesters.push(gpa);

displaySemesters();
saveData();

document.getElementById("semesterGPA").value="";

});

// Display Semester List

function displaySemesters() {

    semesterTable.innerHTML = "";

    semesters.forEach((gpa, index) => {

        semesterTable.innerHTML += `

        <tr>

            <td>Semester ${index + 1}</td>

            <td>${gpa}</td>

            <td>

                <button
                class="delete-btn"
                onclick="deleteSemester(${index})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// Delete Semester

function deleteSemester(index){

    semesters.splice(index,1);

    displaySemesters();

    if(semesters.length===0){

        document.getElementById("cgpaResult").innerText="0.00";
        document.getElementById("currentCGPA").innerText="0.00";

    }

    saveData();

}

// Calculate CGPA

calculateCGPABtn.addEventListener("click", () => {

    if (semesters.length === 0) {

        alert("Add at least one semester.");

        return;

    }

    let total = 0;

    semesters.forEach(gpa => {

        total += gpa;

    });

    const cgpa = (total / semesters.length).toFixed(2);

    document.getElementById("cgpaResult").innerText = cgpa;

    document.getElementById("currentCGPA").innerText = cgpa;
    saveData();

});

// ================= WHAT IF PREDICTOR ================= //

const predictBtn = document.getElementById("predictBtn");

predictBtn.addEventListener("click", () => {

    const currentCGPA = Number(document.getElementById("currentCGPAInput").value);

    const completed = Number(document.getElementById("completedSemesters").value);

    const remaining = Number(document.getElementById("remainingSemesters").value);

    const futureGPA = Number(document.getElementById("futureGPA").value);

    if(

        currentCGPA<=0 ||

        completed<=0 ||

        remaining<=0 ||

        futureGPA<=0 ||

        futureGPA>10

    ){

        alert("Please enter valid values.");

        return;

    }

    const totalPoints = currentCGPA * completed;

    const futurePoints = futureGPA * remaining;

    const finalCGPA = Number(
    (
        (totalPoints + futurePoints) /
        (completed + remaining)
    ).toFixed(2)
);

    document.getElementById("predictedCGPA").innerText = finalCGPA;

    let message="";

    if(finalCGPA>=9){

        message="🏆 Excellent! You're on track for a 9+ CGPA.";

    }

    else if(finalCGPA>=8){

        message="🎯 Great progress! Keep pushing for your target.";

    }

    else{

        message="📚 Focus on upcoming semesters to improve your CGPA.";

    }

    document.getElementById("predictionMessage").innerText=message;

});
// ================= LOCAL STORAGE =================//

// Save all data
function saveData() {

    localStorage.setItem("subjects", JSON.stringify(subjects));
    localStorage.setItem("semesters", JSON.stringify(semesters));

}

// Load all data
function loadData() {

    const savedSubjects = localStorage.getItem("subjects");
    const savedSemesters = localStorage.getItem("semesters");

    if (savedSubjects) {

        subjects = JSON.parse(savedSubjects);
        displaySubjects();
    }

    if (savedSemesters) {

        semesters = JSON.parse(savedSemesters);
        displaySemesters();


    }

}

// Load when page opens

loadData();