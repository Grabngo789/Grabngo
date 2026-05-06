let prices = {
burger:0.200,
shawarma:0.250,
pizza:0.500
};

let quantities = {
burger:0,
shawarma:0,
pizza:0
};

let selected = {};

let orderId = "GG" + Math.floor(Math.random()*99999);

function show(id){
document.querySelectorAll('.page').forEach(p=>{
p.classList.remove('active');
});

document.getElementById(id).classList.add('active');
}

function goLogin(){

let name = document.getElementById('name').value;

if(!name || /[0-9]/.test(name)){
document.getElementById('e1').innerText =
"Enter valid name";
return;
}

if(!document.getElementById('agree1').checked ||
!document.getElementById('agree2').checked){
alert("Please tick all checkboxes");
return;
}

show('login');
}

function goMenu(){

let user = document.getElementById('user').value;

if(user.length < 3){
document.getElementById('e2').innerText =
"Invalid username";
return;
}

show('menu');
}

function toggleItem(item,state){
selected[item] = state;

if(!state){
quantities[item]=0;
document.getElementById(item).innerText=0;
updateTotal();
}
}

function add(item,val){

if(!selected[item]) return;

quantities[item] = Math.max(0, quantities[item]+val);

document.getElementById(item).innerText =
quantities[item];

updateTotal();
}

function updateTotal(){

let total = 0;

for(let item in quantities){
total += quantities[item] * prices[item];
}

document.getElementById('total').innerText =
total.toFixed(3)+" OMR";
}

function goPay(){
show('pay');
}

function confirmOrder(){

let total = 0;

let items = "";

for(let item in quantities){

if(quantities[item] > 0){

let cost = quantities[item] * prices[item];

total += cost;

items +=
"• " + item +
" x" + quantities[item] +
" = " + cost.toFixed(3) +
" OMR\n";
}
}

window.orderData = {
name:document.getElementById('name').value,
class:document.getElementById('cls').value,
parent:document.getElementById('parent').value,
items:items,
total:total.toFixed(3)
};

document.getElementById('summary').innerText =
"Order ID: " + orderId +
" | Total: " + total.toFixed(3) + " OMR";

show('done');
}

function sendWhatsApp(){

let o = window.orderData;

let msg =
"Grab & Go - Order Receipt\n\n"+
"Order ID: "+orderId+"\n\n"+
"Student: "+o.name+"\n"+
"Class: "+o.class+"\n\n"+
"Items Ordered:\n"+o.items+"\n"+
"Total Amount: "+o.total+" OMR\n\n"+
"Please show this receipt at the counter during pickup.\n"+
"Kindly bring the exact amount on collection day.\n\n"+
"Thank you for ordering from Grab & Go.";

let url =
"https://wa.me/"+o.parent+
"?text="+encodeURIComponent(msg);

window.open(url);
}

function nav(id,el){

show(id);

document.querySelectorAll('.nav div').forEach(d=>{
d.classList.remove('active');
});

el.classList.add('active');
}