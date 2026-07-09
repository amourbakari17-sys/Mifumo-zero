function login(){

let user = document.getElementById("username").value.toLowerCase();
let pass = document.getElementById("password").value;

let users = [

{username:"rashidi", password:"1234", name:"SGT RASHIDI", role:"Guard"},
{username:"amour", password:"1235", name:"PC AMOUR", role:"Admin"},
{username:"morisi", password:"1236", name:"SSGT MORISI", role:"Guard"},
{username:"philimon", password:"1237", name:"SGT PHILIMON", role:"Guard"},
{username:"zai", password:"1238", name:"SGT ZAI", role:"Guard"},
{username:"yunike", password:"1239", name:"PC YUNIKE", role:"Guard"},
{username:"dewji", password:"1240", name:"PC DEWJI", role:"Guard"},
{username:"tajaeli", password:"1241", name:"PC TAJAELI", role:"Guard"},
{username:"mlewa", password:"1242", name:"INSP. V. MLEWA", role:"Admin"}

];

];


let account = users.find(function(u){

return u.username === user && u.password === pass;

});


if(account){

localStorage.setItem("username", account.name);

document.getElementById("msg").style.color="green";
document.getElementById("msg").innerHTML="Karibu "+account.name;


setTimeout(function(){

window.location="dashboard.html";

},1000);


}else{

document.getElementById("msg").style.color="red";
document.getElementById("msg").innerHTML="Username au Password si sahihi.";

}

}