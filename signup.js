let firstname = document.getElementById("info");
let lastname = document.getElementById("info2");
let day = document.getElementById("day");
let month = document.getElementById("month");
let year = document.getElementById("year");
let userGender = document.getElementById("gender");
let useremail = document.getElementById("address");
let userpass = document.getElementById("password");




function submitHandler(){
    if(!firstname.value || !lastname.value || !day.value || !month.value || !year.value || !userGender.value || !useremail.value || !userpass.value){
        return alert("All fields are required");
    }

    console.log("firstname ==>",firstname.value);
console.log("lastname ==>",lastname.value);
console.log("day ==>",day.value);
console.log("month ==>",month.value);
console.log("year ==>",year.value);
console.log("userGender ==>",userGender.value);
console.log("useremail ==>",useremail.value);
console.log("userpass ==>",userpass.value);

}



// function checkAddress(fieldId) {
//     if (document.getElementById(fieldId).value=== '' ){
//         alert("Email is Required !");
//     } if (document.getElementById(fieldId).value=== '' ){
//         alert("Email is Required !");
// }