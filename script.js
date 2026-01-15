// Add this at the top to ensure variables are linked correctly
let birthdate = document.getElementById('birthdate');   
let result = document.getElementById('result');
let nameInput = document.getElementById('name');
let resultArray = [];

function calculateAge() {
    if (!birthdate.value || !nameInput.value) {
        alert("Please enter both a name and a birthdate!");
        return;
    }

    let birthDateValue = new Date(birthdate.value);
    let today = new Date();
    let age = today.getFullYear() - birthDateValue.getFullYear();
    let m = today.getMonth() - birthDateValue.getMonth();
    
    if (m < 0 || (m === 0 && today.getDate() < birthDateValue.getDate())) {
        age--;
    }

    let resultObject = {
        name: nameInput.value,
        birthday: birthdate.value,
        age: age
    };

    resultArray.push(resultObject);
    localStorage.setItem("ages", JSON.stringify(resultArray));
    
    displayResults();
    
    // Clear inputs immediately
    birthdate.value = "";
    nameInput.value = "";
}

function displayResults() {
    result.innerHTML = "";
    resultArray.forEach(function(item) {
        let li = document.createElement("li");
        // Creating a cleaner structure inside the LI
        li.innerHTML = `<strong>${item.name}</strong> <span>${item.birthday}</span> <mark>${item.age} Years Old</mark>`;
        result.appendChild(li);
    });
}

// Load from LocalStorage on page load
const savedResults = localStorage.getItem("ages");
if (savedResults) {
    resultArray = JSON.parse(savedResults);
    displayResults();
}