// var darkBtn = document.getElementById("btn");

// function startDark() {
//   if (darkBtn.innerHTML === "light") {
//     darkBtn.innerHTML = "Dark";
//     document.body.style.backgroundColor = "black";
//   } else if (darkBtn.innerHTML === "Dark") {
//     darkBtn.innerHTML = "light";
//     document.body.style.backgroundColor = "white";
//   }
// }

function formValidation() {
  var firstName = document.getElementById("fName").value;
  var lastName = document.getElementById("lName").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("Password").value;
  var rePassword = document.getElementById("rePassword").value;
  var phoneNumber = document.getElementById("phoneNumber").value;

  var nameError = document.getElementById("nameError");
  var lNameError = document.getElementById("lNameError");
  var emailError = document.getElementById("emailError");
  var passwordError = document.getElementById("passwordError");
  var rePasswordError = document.getElementById("rePasswordError");
  var phoneNumberError = document.getElementById("phoneNumberError");

  nameError.innerHTML = "";
  lNameError.innerHTML = "";
  emailError.innerHTML = "";
  passwordError.innerHTML = "";
  rePasswordError.innerHTML = "";
  phoneNumberError.innerHTML = "";

  var valid = true;

   if (firstName === "") {
    nameError.innerHTML = "this name is re1";
    valid=false;
  } if (firstName.length <= 3) {
    nameError.innerHTML = "the name must be more than three chars";
    valid = false;
  }

   if (lastName === "") {
    lNameError.innerHTML = "this name is req";
    valid = false;
  }
 if (email === "" || !email.includes("@") || !email.includes(".")) {
        emailError.innerHTML = "email is must be like that ==> example@gmail.com";
    valid = false;
  }
   if (password === "" || password.length < 6) {
    passwordError.innerHTML = "password is not valid ";
    valid = false;
  }
   if (rePassword === "" || rePassword != password) {
    rePasswordError.innerHTML = "rePassword req and must match password";
    valid = false;
  }
   if (phoneNumber === "" || phoneNumber.length != 11) {
    phoneNumberError.innerHTML = "Tis phone number is not valid ";
    valid = false;
  }




  if  (valid){
    window.alert('Welcome mr '+firstName+" the data is valid ")

  }




}


function clearData(){
      var nameError = document.getElementById("nameError");
  var lNameError = document.getElementById("lNameError");
  var emailError = document.getElementById("emailError");
  var passwordError = document.getElementById("passwordError");
  var rePasswordError = document.getElementById("rePasswordError");
  var phoneNumberError = document.getElementById("phoneNumberError");

  nameError.innerHTML = "";
  lNameError.innerHTML = "";
  emailError.innerHTML = "";
  passwordError.innerHTML = "";
  rePasswordError.innerHTML = "";
  phoneNumberError.innerHTML = "";
}