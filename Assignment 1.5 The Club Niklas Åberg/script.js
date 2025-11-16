let age = document.getElementById("ageInput").value;
let vip = document.getElementById("vipCheckbox").checked;

if (vip === true) alert("Welcome in my best VIP customer!");
else if (age >= 18) {
  alert("Access Granted");
} else {
  alert("Access Denied");
}
