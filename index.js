const button = document.querySelector(".btn");
button.addEventListener("click", calculateAmout);

const buttonTip = document.querySelector(".addTip");
buttonTip.addEventListener("click", calculateTip);

function calculateTip(e) {
     e.preventDefault();
     tip.style.display = "block";
}

function calculateAmout(e) {
    e.preventDefault();
    const bill = document.querySelector(".bill").value;
    const people = document.querySelector(".people").value;
    const tip = document.querySelector("#tip").value;

    if (bill === "" || people === "" || people < 1) {
        Swal.fire({
             icon: "error",
             title: "Error!",
             text: "Please enter your information!",
        });
    }

    
    let amountPerPerson = bill/people;
    amountPerPerson = ~~ amountPerPerson;
    let tipPerPerspon = (bill * tip) / people;
    tipPerPerspon = ~~ tipPerPerspon;
    let totalSum = amountPerPerson + tipPerPerspon;
    totalSum = ~~ totalSum;

    document.querySelector("#divedBill").textContent = amountPerPerson.toFixed(2);
    document.querySelector("#divedTip").textContent = tipPerPerspon.toFixed(2);
    document.querySelector("#totalSum").textContent = totalSum.toFixed(2);

}




