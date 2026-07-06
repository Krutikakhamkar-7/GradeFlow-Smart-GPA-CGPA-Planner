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

});