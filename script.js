let birthdate = document.getElementById('birthdate');   
let ageDisplay = document.getElementById('ageDisplay');
function calculateAge() {
    let birthDateValue = new Date(birthdate.value);
    let today = new Date();
    let age = today.getFullYear() - birthDateValue.getFullYear();
    let monthDifference = today.getMonth() - birthDateValue.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDateValue.getDate())) {
        age--;
    }
     ageDisplay.textContent = age + " years old"; 
     setTimeout(birthdateClear, 8000)
}

birthdate.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        calculateAge()
    }   
    
})

function birthdateClear() {
    birthdate.value = "";
    ageDisplay.textContent = "";
}


   
