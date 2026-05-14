function validation(){

    var fName = document.getElementById("fName").value;
    var lName = document.getElementById("lName").value;
    var email = document.getElementById("email").value;
    var userPassword = document.getElementById("userPassword").value;
    var rePassword = document.getElementById("rePassword").value;
    var userNumber = document.getElementById("userNumber").value;

    var fNameError = document.getElementById("fNameError");
    var lNameError = document.getElementById("lNameError");
    var emailError = document.getElementById("emailError");
    var userPasswordError = document.getElementById("userPasswordError");
    var rePasswordError = document.getElementById("rePasswordError");
    var userNumberError = document.getElementById("userNumberError");

    fNameError.innerHTML = "";
    lNameError.innerHTML = "";
    emailError.innerHTML = "";
    userPasswordError.innerHTML = "";
    rePasswordError.innerHTML = "";
    userNumberError.innerHTML = "";

    var isValid = true;

     if(fName === "" || fName.length < 3){
        fNameError.innerHTML = "the name is required";
        isValid = false;
    }

     if(lName === "" || lName.length < 3){
        lNameError.innerHTML = "last name is not valid";
        isValid = false;
    }

     if(email === "" || !email.includes("@") || !email.includes(".com")){
        emailError.innerHTML = "email must be like example@gmail.com";
        isValid = false;
    }

     if(userNumber === "" || userNumber.length != 11 || !userNumber.startsWith("01")){
        userNumberError.innerHTML = "Enter correct number";
        isValid = false;
    }

     if(userPassword === "" || userPassword.length < 6){
        userPasswordError.innerHTML = "Enter correct password";
        isValid = false;
    }

     if(rePassword !== userPassword){
        rePasswordError.innerHTML = "re password must match password";
        isValid = false;
    }

    if(isValid){
        
    fNameError.innerHTML = "";
    lNameError.innerHTML = "";
    emailError.innerHTML = "";
    userPasswordError.innerHTML = "";
    rePasswordError.innerHTML = "";
    userNumberError.innerHTML = "";
        alert("Welcome mr " + fName + " " + lName + " in my website");
        window.location.href = "../bages/welcome.html";
    }
}


 
        function openMenu(){
    document.getElementById("sideMenu").style.left = "0";
}

function closeMenu(){
    document.getElementById("sideMenu").style.left = "-300px";
}
   

 


var darkBtn = document.getElementById("darkMose");

function startDark() {
  if (darkBtn.innerHTML === "Light") {
 

   darkBtn.innerHTML = "Dark";
  document.body.style.backgroundColor= "#E8EDF2";
  } else if (darkBtn.innerHTML === "Dark") {
    darkBtn.innerHTML = "Light";
    document.body.style.backgroundColor = "#2C3947";
  }
}


  document.body.style.backgroundColor= "#E8EDF2";