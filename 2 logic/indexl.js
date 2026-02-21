const form = document.getElementById("form");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const cpassword = document.querySelector("#cpassword");

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   validateInputs();
// });

form.addEventListener("submit", (e) => {
  //success na true(alert) apd illa ithu true illana(preventdefault)
  if (!validateInputs()) {
    e.preventDefault();
  } else {
    alert("🎉🎉Account Created Successfully  🎉🎉");
  }
});

function validateInputs() {
  // when user type extra space to remove use trim
  const usernameval = username.value.trim();
  const emailVal = email.value.trim();
  const passwordVal = password.value.trim();
  const cpasswordVal = cpassword.value.trim();

  let success = true;
  clearErrors();
  //   username check
  if (usernameval === "") {
    success = false;
    setError(username, "Username is required");
  } else {
    setSuccess(username);
  }
  //email check
  if (emailVal === "") {
    success = false;
    setError(email, "Email is required");
  }
  //crtha illana error katu
  else if (!validateEmail(emailVal)) {
    success = false;
    setError(email, "Please enter valid email");
  } else {
    setSuccess(email);
  }

  //password check
  if (passwordVal === "") {
    success = false;
    setError(password, "Please enter a password");
  } else if (passwordVal.length < 8) {
    success = false;
    setError(password, "password must be atleast 8 charaters");
  }
   else if (!/(?=.*[A-Z])(?=.*[0-9]).{8,}/.test(passwordVal)) {
    success = false;
    setError(password, "Password must contain 1 uppercase letter and 1 number");
  } else {
    setSuccess(password);
  }

  // cpaassword check
  if (cpasswordVal === "") {
    success = false;
    setError(cpassword, "confirm password is required");
  } else if (cpasswordVal !== passwordVal) {
    success = false;
    setError(cpassword, "password does not match");
  } else {
    setSuccess(cpassword);
  }
  return success;
}

// to display error
//element - password, msg- pwd is required
function setError(element, message) {
 //const inputgroup = element.parentElement;
 const inputgroup = element.closest(".input-group");
  const errorElement = inputgroup.querySelector(".error");

  errorElement.innerText = message;
  inputgroup.classList.add("error");
  inputgroup.classList.remove("success");
}
// suceess
function setSuccess(element) {
  //const inputgroup = element.parentElement;
  //Finds the nearest parent that has class .input-group.closest() → moves upward in DOM
  const inputgroup = element.closest(".input-group");
  const errorElement = inputgroup.querySelector(".error");

  errorElement.innerText = "";
  inputgroup.classList.add("success");
  inputgroup.classList.remove("error");
}
const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
};

function clearErrors() {
  let inputGroups = document.querySelectorAll(".input-group");

  inputGroups.forEach((group) => {
    group.classList.remove("error", "success");//css class hha remove panrom for all .input group

    const errorElement = group.querySelector(".error");//text ha clear panrom in error div
    if (errorElement) {
      errorElement.innerText = "";
    }
  });
}

//id=>input field id (password or cpassword)//icon=>clicked eye icon element
function togglePassword(id, icon) {
  const input = document.getElementById(id);

  if (input.type === "password") {
    input.type = "text";
    icon.innerText = "🙈";
  } else {
    input.type = "password";
    icon.innerText = "👁";
  }
}
//When user clicks 👁:if (input.type === "password")Yes → It is hidden
// //So it changes:input.type = "text";Password: MyPass123 Icon: 🙈
//Now type is "text" So else runs:Password: •••••••• Icon: 👁
//IF U WANT U CAN USE THIS CODE INSTEAD OF ABOVE CODE
// form.addEventListener("submit", (e) => {
//   if (!validateInputs()) {
//     e.preventDefault();
//   } else {
//     alert("🎉🎉Account Created Successfully  🎉🎉");
//   }
// });

//validate inputs while user is typing
[username, email, password, cpassword].forEach((input) => {
  input.addEventListener("input", validateInputs);
});