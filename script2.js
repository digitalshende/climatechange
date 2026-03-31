document.getElementById("contactForm").addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("phone no").value;

let formMessage = document.getElementById("formMessage");

if(name === "" || email === "" || phone no === ""){
formMessage.style.color = "red";
formMessage.innerText = "Please fill all fields!";
}else{
formMessage.style.color = "green";
formMessage.innerText = "Your message has been sent successfully!";
}
});