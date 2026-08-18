const products=[
 {id:1,name:"T-Shirt",price:1200,icon:"👕"},
 {id:2,name:"Shoes",price:2500,icon:"👟"},
 {id:3,name:"Watch",price:1800,icon:"⌚"},
 {id:4,name:"Bag",price:1600,icon:"🎒"},
 {id:5,name:"Mobile Accessories",price:900,icon:"📱"},
 {id:6,name:"Perfume",price:1400,icon:"🧴"}
];
let cart=JSON.parse(localStorage.getItem("muzamil_cart")||"[]");
const productsEl=document.getElementById("products");
const cartEl=document.getElementById("cartItems");
const totalEl=document.getElementById("total");
const countEl=document.getElementById("count");

function renderProducts(){
 productsEl.innerHTML=products.map(p=>`<div class="card"><div class="emoji">${p.icon}</div><h3>${p.name}</h3><div class="price">Rs. ${p.price.toLocaleString()}</div><button class="primary" onclick="add(${p.id})">Add to Cart</button></div>`).join("");
}
function add(id){cart.push(products.find(p=>p.id===id));save();renderCart();}
function remove(i){cart.splice(i,1);save();renderCart();}
function save(){localStorage.setItem("muzamil_cart",JSON.stringify(cart));}
function renderCart(){
 countEl.textContent=`(${cart.length})`;
 if(!cart.length){cartEl.innerHTML="<p>Your cart is empty.</p>";totalEl.textContent="0";return}
 cartEl.innerHTML=cart.map((p,i)=>`<div class="cart-row"><span>${p.name}</span><span>Rs. ${p.price.toLocaleString()} <button onclick="remove(${i})">Remove</button></span></div>`).join("");
 totalEl.textContent=cart.reduce((s,p)=>s+p.price,0).toLocaleString();
}
document.getElementById("checkout").onclick=()=>{
 if(!cart.length)return alert("Please add a product first.");
 const name=prompt("Customer name:");
 const phone=prompt("Mobile number:");
 const address=prompt("Delivery address:");
 if(name&&phone&&address){
   alert(`Order received for ${name}.\nPayment: Cash on Delivery\nWe will contact you at ${phone}.`);
   cart=[];save();renderCart();
 }
};
let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;document.getElementById("installBtn").hidden=false;});
document.getElementById("installBtn").onclick=async()=>{
 if(!deferredPrompt)return;
 deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt=null;
 document.getElementById("installBtn").hidden=true;
};
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js"));
renderProducts();renderCart();