function taskOne() {

let windowHeight = window.innerHeight;
let windowWidth = window.innerWidth;
let newWindow = window.open('https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fnotifications%2F%3Ffilter%3Dall', '_blank',`width=${windowWidth/2},height=${windowHeight}`);

setTimeout(function() {
    newWindow.close();
}, 5000);

}


function taskThree() {

let add=/\d*[1359]$/
let even=/\d*[02468]$/
let numberInput = document.getElementById('numberInput');
numberInput.onkeyup=function(){
if (add.test(numberInput.value)) {
        alert("The number is odd");
} else  {
        alert("The number is even");
} 

}




}
taskThree();





let fullName = document.getElementById('fullName');

fullName.addEventListener('focus', function() {
    fullName.style.border = '5px solid green';
});

fullName.addEventListener('blur', function() {
    fullName.style.border="none"
});


fullName.addEventListener("keyup",function(){
if(fullName.value.length > 3){
   document.getElementById('fullNameError').style.display = 'none';
    
}else{
        document.getElementById('fullNameError').style.display = 'block';
}

})


let confirmPassword = document.getElementById('confirmPassword');
let password = document.getElementById('password');

confirmPassword.addEventListener('keyup', function() {
if(confirmPassword.value === password.value){
   confirmPassword.style.border = '5px solid green';
}else{
   confirmPassword.style.border = '5px solid red';
}
});
fullName.addEventListener('keyup', function() {

if(fullName.value.length > 3){
    fullName.style.color = 'lightgreen';
}else{
   fullName.style.color = 'lightcoral';
}

})


document.getElementById("previewImage").src="./WhatsApp Image 2025-08-14 at 11.44.38_c8afe1fd.jpg";





let submitBtn = document.getElementById('submitBtn');

submitBtn.addEventListener('click', function(e) {
    if (fullName.value.length > 3 && confirmPassword.value === password.value) {
        


    } 
    else {
        
        
        e.preventDefault();
        alert('Please fix the errors in the form.');
        document.getElementById("previewImage").src="./WhatsApp Image 2025-08-14 at 11.44.38_9ff71a6c.jpg";
    }
});




let allS=document.querySelectorAll('#myUl li');
let chan=Array.from(allS);

chan.forEach(function(item) {
item.addEventListener('click', function() {
    if (item.style.color === 'yellow') {
                item.style.color = 'black';

    }
    else{
                 item.style.color = 'yellow';


    }
    

});
})