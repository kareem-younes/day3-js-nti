function handleSubmit() {


let u=new URLSearchParams(window.location.search);
console.log(u.get('data'));
console.log(u.get('email'));
document.getElementById('my-name').innerText ="your name is  "+ u.get('data');
document.getElementById('my-email').innerText ="your email is"+ u.get('email');

}

handleSubmit()