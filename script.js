const scriptURL = "https://script.google.com/macros/s/AKfycby_jaazn5nC-kdTb5dM0nFelUjw2e__k0ZXQuVqQeJpRwDjJRTp9p72RPzmTXD5uSyS/exec";


// Transaction Counter

let transactionCount = 0;

// Generate Water Bill

function generateBill() {

    // DOM Access Methods
    const customerName = document.getElementById("customerName").value.trim();
    const consumption = parseFloat(document.getElementById("consumption").value);
    const customerType = document.getElementById("customerType").value;

    const output = document.getElementById("output");
    const counter = document.getElementById("transactionCount");

    // ===============================    // Input Validation

    if (
        customerName === "" ||
        isNaN(consumption) ||
        consumption <= 0 ||
        customerType === ""
    ) {
        alert("Please complete all fields correctly.");
        return;
    }

    // Determine Rate using if...else

    let rate = 0;

    if (consumption <= 20) {
        rate = 25;
    }
    else if (consumption <= 40) {
        rate = 35;
    }
    else if (consumption <= 60) {
        rate = 45;
    }
    else {
        rate = 60;
    }


    // Compute Bill

    let totalAmount = consumption * rate;

    let discount = 0;


    // Discount using switch

    switch (customerType) {

        case "Senior Citizen":
            discount = totalAmount * 0.25;
            break;

        case "Solo Parent":
            discount = totalAmount * 0.15;
            break;

        default:
            discount = 0;
    }

    let finalAmount = totalAmount - discount;


    // Loop Requirement

    let stars = "";

    for (let i = 0; i < 40; i++) {
        stars += "=";
    }


    // Increase Transaction Count

    transactionCount++;
    counter.textContent = transactionCount;


    // Display Billing Statement

    output.innerHTML = `
        <h2>Water Billing Statement</h2>

        <pre>
${stars}

Customer Name      : ${customerName}
Customer Type      : ${customerType}
Consumption        : ${consumption} m³

Rate               : ₱${rate.toFixed(2)}

Total Amount       : ₱${totalAmount.toFixed(2)}
Discount           : ₱${discount.toFixed(2)}

----------------------------------------

Amount to Pay      : ₱${finalAmount.toFixed(2)}

${stars}
        </pre>
    `;


    // Save to Google Sheets

    fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify({
            customerName: customerName,
            consumption: consumption,
            customerType: customerType,
            rate: rate,
            totalAmount: totalAmount,
            discount: discount,
            finalAmount: finalAmount
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Transaction saved successfully.");
    })
    .catch(error => {
        console.error("Error saving transaction:", error);
    });
}

    // Reset Button

function resetForm() {

    document.getElementById("customerName").value = "";
    document.getElementById("consumption").value = "";
    document.getElementById("customerType").selectedIndex = 0;
    
    document.getElementById("output").innerHTML = "";
}

