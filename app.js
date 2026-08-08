const products=[
{id:1,name:"Samsung Galaxy A16",price:13999,emoji:"📱",info:"8GB • 128GB • 5G"},
{id:2,name:"Redmi Note Series",price:12999,emoji:"📲",info:"8GB • 128GB • Fast Charge"},
{id:3,name:"Realme Narzo",price:11999,emoji:"📱",info:"6GB • 128GB • 5G"},
{id:4,name:"Vivo Y Series",price:14999,emoji:"📲",info:"8GB • 128GB • AMOLED"}
];
let cart=JSON.parse(localStorage.getItem("goswami_cart")||"[]");
const grid=document.getElementById("grid");
function money(n){return n.toLocaleString("en-IN")}
function render(){
 grid.innerHTML=products.map(p=>`<article class="card"><div class="phone">${p.emoji}</div><h3>${p.name}</h3><div class="small">${p.info}</div><div class="price">₹${money(p.price)}</div><button class="add" onclick="add(${p.id})">कार्ट में जोड़ें</button></article>`).join("");
 document.getElementById("count").textContent=cart.reduce((a,x)=>a+x.qty,0);
}
function add(id){let x=cart.find(i=>i.id===id);x?x.qty++:cart.push({id,qty:1});save();openCart()}
function save(){localStorage.setItem("goswami_cart",JSON.stringify(cart));render()}
function openCart(){document.getElementById("cartModal").style.display="flex";let box=document.getElementById("cartItems");if(!cart.length){box.innerHTML='<p class="muted">कार्ट खाली है।</p>';document.getElementById("total").textContent=0;return}let total=0;box.innerHTML=cart.map(i=>{let p=products.find(x=>x.id===i.id);total+=p.price*i.qty;return `<div class="item"><span>${p.name} × ${i.qty}</span><b>₹${money(p.price*i.qty)}</b></div>`}).join("");document.getElementById("total").textContent=money(total)}
function closeCart(){document.getElementById("cartModal").style.display="none"}
function checkout(){if(!cart.length)return alert("पहले कोई product चुनें।");alert("Checkout demo तैयार है। असली UPI/Card payment के लिए payment gateway (जैसे Razorpay/Cashfree) की merchant keys और backend जोड़ना होगा।");}
render();
