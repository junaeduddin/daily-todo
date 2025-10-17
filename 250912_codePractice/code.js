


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
    let customerName = custName(); //previous function call 
    let change = `Payment Successful for ${customerName}. Change Amount: TK${(paidAmount - payableAmount)}`;
    return change;
}
console.log(nameTaka());


function add(a, b) {
  return a + b;
}
console.log(add(2, 3)); // 5
