// Form Validation start

document.getElementById("contact_form").addEventListener("submit", function (e) {
    e.preventDefault()
    var name = document.getElementById("name").value;
    var number = document.getElementById("number").value;
    var email = document.getElementById("email").value;

    var nameError = document.getElementById("nameError")
    var numberError = document.getElementById("numberError")
    var emailError = document.getElementById("emailError")

     nameError.textContent = "";
     numberError.textContent = "";
     emailError.textContent = "";

let valid= true

    if (name === "") {
        nameError.textContent = "Please Enter Your Name"
        valid = false

    } else if(name.length < 3 || name.length > 12){
        nameError.textContent = "name should between 3 and 12"
        valid=false
    }

    if (number === "") {
            numberError.textContent = "Enter Your Number"
            valid = false   
        } else if (number.length < 3 || number.length > 12) {
            numberError.textContent = "Number Must Be Between 3 & 12 numbers"
            valid=false
         } else if (!(number.startsWith("010")|| number.startsWith("011") || number.startsWith("012") ||number.startsWith("015"))) {
            numberError.textContent = "Start The Number Correctly"
            valid = false
        }

    if (email === "") {
        emailError.textContent = "Enter your email";
        valid = false

    } else if(email.indexOf("@")=== -1 || email.indexOf(".")=== -1 ){
        emailError.textContent="Please,Enter A valide Email"
        valid=false
    }

    if (valid){
        alert("Your Form submitted successfully!")
    }
});

// Form Validation End


// Slider start

var container=document.querySelector(".doctors");
var card=document.querySelectorAll(".doctor");
var prev=document.querySelector("#prev")
var next=document.querySelector("#next")

let index=0;

function showimage(){
    container.style.transform=`translateX(${-index*100}%)`
}

prev.addEventListener("click",()=>{
    index=(index > 0)? index - 1 : card.length -1;
    showimage();        
})

next.addEventListener("click",()=>{
    index=(index < card.length -1 )?index + 1 : 0 
    showimage();
});







// slider end


