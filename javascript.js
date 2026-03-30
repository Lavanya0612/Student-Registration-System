// Getting saved student records from browser storage
let studentList = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

displayStudents();

form.addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();

  if(name === "" || id === "" || email === "" || contact === ""){
    alert("All fields are required");
    return;
  }

  if(!/^[A-Za-z ]+$/.test(name)){
    alert("Name should contain only characters");
    return;
  }

  if(!/^[0-9]+$/.test(id)){
    alert("Student ID should contain only numbers");
    return;
  }

  if(!/^[0-9]{10,}$/.test(contact)){
    alert("Contact number must be at least 10 digits");
    return;
  }

  const studentData = { name, email, id, contact };

  if(editIndex === -1){
    studentList.push(studentData);
  } else {
    studentList[editIndex] = studentData;
    editIndex = -1;
  }

  localStorage.setItem("students", JSON.stringify(studentList));
  form.reset();
  displayStudents();
});

function displayStudents(){
  table.innerHTML = "";

  studentList.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.id}</td>
      <td>${student.contact}</td>
      <td>
        <button class="action-btn" onclick="editStudent(${index})">Edit</button>
        <button class="action-btn" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;

    table.appendChild(row);
  });
}

function editStudent(index){
  const student = studentList[index];
  document.getElementById("name").value = student.name;
  document.getElementById("studentId").value = student.id;
  document.getElementById("email").value = student.email;
  document.getElementById("contact").value = student.contact;
  editIndex = index;
}

function deleteStudent(index){
  studentList.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(studentList));
  displayStudents();
}
