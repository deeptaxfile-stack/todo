let form = document.querySelector("form");
let main = document.querySelector(".main");
let cAll = document.querySelector("#cAll");

let editIndex = null; // Track which item is being edited

form.addEventListener("submit", (event) => {
  let name = event.target.uname.value;
  let email = event.target.email.value;
  let phone = event.target.phone.value;

  let userData = JSON.parse(localStorage.getItem("userDetails")) ?? [];

  // If editing an existing item
  if (editIndex !== null) {
    userData[editIndex] = {
      name: name,
      email: email,
      phone: phone,
    };
    localStorage.setItem("userDetails", JSON.stringify(userData));
    editIndex = null; // Reset edit mode
    event.target.reset();
    alert("Item updated successfully!");
  } else {
    // Adding new item
    let checkStatus = 0;
    for (let v of userData) {
      if (v.email == email || v.phone == phone) {
        checkStatus = 1;
        break;
      }
    }
    if (checkStatus == 1) {
      alert("Email or phone number is already exist");
      event.target.reset();
    } else {
      userData.push({
        name: name,
        email: email,
        phone: phone,
      });

      localStorage.setItem("userDetails", JSON.stringify(userData));
      event.target.reset();
    }
  }
  displayData();

  event.preventDefault();
});



let displayData = () => {
  let userData = JSON.parse(localStorage.getItem("userDetails")) ?? [];
  let finalData = "";
  userData.forEach((element, i) => {
    finalData += `<div class="items">
        <span onclick='removeData(${i})'>&times;</span>
        <button onclick="editData(${i})">✎</button>

        <h5>Name</h5>
        <div>${element.name}</div>

        <h5>Email</h5>
        <div>${element.email}</div>

        <h5>Phone</h5>
        <div>${element.phone}</div>
      </div>`;
  });

  main.innerHTML = finalData;
};

let removeData = (index) => {
  let userData = JSON.parse(localStorage.getItem("userDetails")) ?? [];
  userData.splice(index, 1);
  localStorage.setItem("userDetails", JSON.stringify(userData));
  displayData();
};

let editData = (index) => {
  let userData = JSON.parse(localStorage.getItem("userDetails")) ?? [];
  let item = userData[index];
  
  form.uname.value = item.name;
  form.email.value = item.email;
  form.phone.value = item.phone;
  
  editIndex = index;

  form.uname.focus();
};




cAll.addEventListener("click", () => {
  localStorage.clear("userDetails");
  editIndex = null; // Reset edit mode
  form.reset();
  displayData();
});
displayData();
