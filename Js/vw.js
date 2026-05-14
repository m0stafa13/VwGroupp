function vwValidation() {
  var email = document.getElementById("email").value;
  var userName = document.getElementById("userName").value;
  var userPhone = document.getElementById("userPhone").value;
  var userMessage = document.getElementById("userMessage").value;
var userAlert=document.getElementById("userAlert")
 var messageError = document.getElementById("messageError");
 var  numberError = document.getElementById("numberError");
 var  nameError = document.getElementById("nameError");
 var  emailError = document.getElementById("emailError");

messageError.innerHTML=""
numberError.innerHTML=""
nameError.innerHTML=""
emailError.innerHTML=""
var isValid =true ;

//email
if (email === "" || !email.includes("@") || !email.includes(".")) {
    emailError.innerHTML="email must be like example@gmail.com"
    isValid=false
}
//user name
if (userName ==="" || userName.length<2) {
    nameError.innerHTML="this name is valid"
    isValid =false
}
//user phone 
if (userPhone===""|| userPhone.length<11) {
numberError.innerHTML="this number is not valid "
        isValid=false
}
//user message 
if (userMessage ==="") {
    messageError.innerHTML="this message is req"
        isValid=false
}
if(isValid){



    messageError.innerHTML=""
numberError.innerHTML=""
nameError.innerHTML=""
emailError.innerHTML=""
userAlert.innerHTML="هنشوف الرساله  "+userName+   " ماشي ياعم   "
}
}







   
        function openMenu(){
    document.getElementById("sideMenu").style.left = "0";
}

function closeMenu(){
    document.getElementById("sideMenu").style.left = "-300px";
}
 