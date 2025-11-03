let employees = [];
const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const message = document.getElementById("message");
const employeeList = document.getElementById("employeeList");

document.getElementById("addUser").addEventListener("click", () => {
  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !profession || !age) {
    message.textContent = "Error : Please Make sure All the fields are filled before adding an employee!";
    message.className = "error";
    return;
  }

  const newEmployee = {
    id: employees.length + 1,
    name,
    profession,
    age,
  };
  employees.push(newEmployee);

  message.textContent = "Success : Employee Added!";
  message.className = "success";

  nameInput.value = "";
  professionInput.value = "";
  ageInput.value = "";

  displayEmployees();
});

function displayEmployees() {
  employeeList.innerHTML = "";

  if (employees.length === 0) {
    employeeList.innerHTML = `<p class="empty-text">You have 0 Employees.</p>`;
    return;
  }

  employees.forEach((emp) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("employee-wrapper");

    const card = document.createElement("div");
    card.classList.add("employee-card");
    card.innerHTML = `
      <div class="employee-info">
        <span>${emp.id}. </span>
        <span>Name : ${emp.name}</span>
        <span>Profession: ${emp.profession}</span>
        <span>Age: ${emp.age}</span>
      </div>
    `;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete User";
    deleteBtn.onclick = () => deleteEmployee(emp.id);

    wrapper.appendChild(card);
    wrapper.appendChild(deleteBtn);

    employeeList.appendChild(wrapper);
  });
}

function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  displayEmployees();
}
