// let user=[
//     {
//         'name':'ws',
//         'email':'ws@gmail.com'
//     },
//      {
//         'name':'os',
//         'email':'os@gmail.com'
//     }
// ]
// localStorage.setItem("name",JSON.stringify(user))

// console.log(JSON.parse(localStorage.getItem("name")));

let form = document.querySelector("form");
let main = document.querySelector(".main");
let cAll = document.querySelector("#cAll");


form.addEventListener("submit", (event) => {
  let name = event.target.uname.value;
  let email = event.target.email.value;
  let phone = event.target.phone.value;

  let checkStatus = 0;

  let userData = JSON.parse(localStorage.getItem("userDetails")) ?? [];
  for (let v of userData) {
    if (v.email == email || v.phone == phone) {
      checkStatus = 1;
      break;
    }
  }
  if (checkStatus == 1) {
    alert("Email or phone number is alredy exist");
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
  displayData();
  //   console.log(userData);
  //   console.log(name, email, phone);
  event.preventDefault();
});

let displayData = () => {
  let userData = JSON.parse(localStorage.getItem("userDetails")) ?? [];
  let finalData = "";
  userData.forEach((element, i) => {
    finalData += `<div class="items">
        <span onclick='removeData(${i})'>&times;</span>
        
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


cAll.addEventListener("click", () => {  
  localStorage.clear("userDarails");
  displayData();
});
displayData();
