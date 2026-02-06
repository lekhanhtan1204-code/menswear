// DATA mẫu

const data={
ao:[
{name:"Áo trơn",color:"black",img:"assets/vintage1.jpg",price:"200k"},
{name:"Áo polo",color:"white",img:"assets/vintage2.jpg",price:"250k"},
{name:"Áo khoác",color:"brown",img:"assets/vintage3.jpg",price:"400k"}
]
};

// LOAD CATEGORY

if(document.getElementById("list")){
let type=new URLSearchParams(location.search).get("type");
let list=document.getElementById("list");
document.getElementById("title").innerText=type.toUpperCase();

data[type].forEach(p=>{
list.innerHTML+=`
<div class="card ${p.color}">
<img src="${p.img}">
<h3>${p.name}</h3>
<p>${p.price}</p>
<button onclick='goProduct(${JSON.stringify(p)})'>Xem</button>
</div>`;
});
}

function filterColor(c){
document.querySelectorAll(".card").forEach(x=>{
x.style.display=(c=="all"||x.classList.contains(c))?"block":"none";
});
}

function goProduct(p){
localStorage.setItem("product",JSON.stringify(p));
location="product.html";
}

// LOAD PRODUCT

if(document.getElementById("name")){
let p=JSON.parse(localStorage.getItem("product"));
img.src=p.img;
name.innerText=p.name;
price.innerText=p.price;
window.current=p;
}

function addCurrent(){
cart.push(current.name);
renderCart();
}

// CART

let cart=[];

function toggleCart(){
cartPanel.classList.toggle("active");
}

function renderCart(){
cartList.innerHTML="";
cart.forEach(i=>cartList.innerHTML+=`<li>${i}</li>`);
}

// DARK MODE

function toggleDark(){
document.body.classList.toggle("dark");
}
