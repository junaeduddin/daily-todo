


function custName() {
    let firstName = "Junaed";
    let lastName = "Hossain";
    let fullName = firstName + " " + lastName;
    return fullName;    
}
console.log(custName()); // Output: Junaed Hossain

function nameTaka() {
    let paidAmount = 500;
    let payableAmount = 550;
    let customerName = custName();
    let change = `Payment Successful for ${customerName}. Change Amount: TK${(paidAmount - payableAmount)}`;
    return change;
}
console.log(nameTaka());
