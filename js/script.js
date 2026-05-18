// ================= USER SYSTEM =================

// REGISTER
function register(){

let user = document.getElementById("username").value;

let pass = document.getElementById("password").value;

let confirm = document.getElementById("confirmPassword").value;

let msg = document.getElementById("loginMsg");

if(user === "" || pass === ""){

msg.innerText = "Please fill all fields";

msg.style.color = "red";

return;

}

if(confirm !== "" && pass !== confirm){

msg.innerText = "Passwords do not match";

msg.style.color = "red";

return;

}

localStorage.setItem("user", user);

localStorage.setItem("pass", pass);

msg.innerText = "Account created successfully";

msg.style.color = "green";

}

// LOGIN
function login(){

let user = document.getElementById("username").value;

let pass = document.getElementById("password").value;

let msg = document.getElementById("loginMsg");

let savedUser = localStorage.getItem("user");

let savedPass = localStorage.getItem("pass");

if(user === savedUser && pass === savedPass){

sessionStorage.setItem("loggedIn", "true");

sessionStorage.setItem("currentUser", user);

msg.innerText = "Login Successful";

msg.style.color = "green";

setTimeout(()=>{

window.location.href = "membership.html";

},1000);

}

else{

msg.innerText = "Invalid Username or Password";

msg.style.color = "red";

}

}

// LOGOUT
function logout(){

localStorage.removeItem("loggedIn");

localStorage.removeItem("currentUser");

alert("Logged out successfully");

window.location.href = "index.html";

}

// ================= JOIN BUTTON =================

function handleJoin(){

let loggedIn = sessionStorage.getItem("loggedIn");

if(loggedIn !== "true"){

let modal = document.getElementById("loginModal");

if(modal){

modal.style.display = "flex";

}

}

else{

window.location.href = "membership.html";

}

}

function goToLogin(){

window.location.href = "login.html";

}

function closeModal(){

let modal = document.getElementById("loginModal");

if(modal){

modal.style.display = "none";

}

}

// ================= MEMBERSHIP =================

function choosePlan(plan){

let loggedIn = sessionStorage.getItem("loggedIn");

if(loggedIn !== "true"){

alert("Please login first");

window.location.href = "login.html";

return;

}

localStorage.setItem("plan", plan);

let msg = document.getElementById("selectedPlanMsg");

if(msg){

msg.innerText = "You selected " + plan + " Plan 🎉";

}

alert(plan + " Plan Selected");

}

// ================= BMI =================

function calculateBMI(){

let h = document.getElementById("height").value;

let w = document.getElementById("weight").value;

let result = document.getElementById("result");

let status = document.getElementById("status");

if(h === "" || w === ""){

alert("Please enter all values");

return;

}

let height = h / 100;

let bmi = w / (height * height);

bmi = bmi.toFixed(2);

result.innerText = "Your BMI: " + bmi;

if(bmi < 18.5){

status.innerText = "Underweight";

status.style.color = "orange";

}

else if(bmi < 25){

status.innerText = "Normal";

status.style.color = "green";

}

else if(bmi < 30){

status.innerText = "Overweight";

status.style.color = "darkorange";

}

else{

status.innerText = "Obese";

status.style.color = "red";

}

}

// ================= CONTACT FORM =================

function validateForm(event){

event.preventDefault();

let name = document.getElementById("name");

let email = document.getElementById("email");

let message = document.getElementById("message");

let msg = document.getElementById("formMsg");

if(

name.value === "" ||

email.value === "" ||

message.value === ""

){

msg.innerText = "Please fill all fields";

msg.style.color = "red";

return;

}

msg.innerText = "Message sent successfully";

msg.style.color = "green";

name.value = "";

email.value = "";

message.value = "";

}

// ================= STORE PRODUCTS =================

let products = [

{
id:1,
name:"Whey Protein",
price:2000,
category:"supplement",
img:"images/whey.jpg"
},

{
id:2,
name:"Gym Gloves",
price:500,
category:"accessories",
img:"images/gloves.jpg"
},

{
id:3,
name:"Gym Shaker",
price:350,
category:"accessories",
img:"images/shaker.jpg"
},

{
id:4,
name:"Gym Bag",
price:1200,
category:"equipment",
img:"images/bag.jpg"
},

{
id:5,
name:"Water Bottle",
price:400,
category:"equipment",
img:"images/bottle.jpg"
},

{
id:6,
name:"Pre Workout",
price:1800,
category:"supplement",
img:"images/pre.jpg"
}

];

// ================= CART =================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// UPDATE CART COUNT
function updateCartCount(){

let count = document.getElementById("cart-count");

if(count){

count.innerText = cart.length;

}

}

updateCartCount();

// DISPLAY PRODUCTS


// ================= DISPLAY PRODUCTS =================

function displayProducts(list){

let container = document.getElementById("products");

if(!container) return;

container.innerHTML = "";

list.forEach(product=>{

container.innerHTML += `

<div class="product-card">

<div class="product-badge">
Popular
</div>

<img src="${product.img}">

<div class="product-content">

<h3>${product.name}</h3>

<p class="price">
₹${product.price}
</p>

<button class="btn" onclick="addToCart(${product.id})">

Add To Cart

</button>

</div>

</div>

`;

});

}

// FIRST LOAD
displayProducts(products);

// ================= SEARCH =================

let search = document.getElementById("search");

if(search){

search.addEventListener("keyup", function(){

let value = this.value.toLowerCase();

let filtered = products.filter(product =>

product.name.toLowerCase().includes(value)

);

displayProducts(filtered);

});

}

// ================= CATEGORY FILTER =================

let categoryFilter = document.getElementById("categoryFilter");

if(categoryFilter){

categoryFilter.addEventListener("change", function(){

let value = this.value;

if(value === "all"){

displayProducts(products);

}

else{

let filtered = products.filter(product =>

product.category === value

);

displayProducts(filtered);

}

});

}

// ADD TO CART
function addToCart(id){

cart.push(id);

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

alert("Product added to cart");

}

// LOAD CART
function loadCart(){

let container = document.getElementById("cart-items");
let itemsTotal = document.getElementById("itemsTotal");
let total = document.getElementById("total");

if(!container) return;

container.innerHTML = "";

let sum = 0;

cart.forEach(id=>{

let product = products.find(p=>p.id === id);

if(product){

sum += product.price;

container.innerHTML += `

<div class="cart-item">

<img src="${product.img}">

<div class="cart-details">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button class="btn" onclick="removeItem(${id})">

Remove

</button>

</div>

</div>

`;

}

});

if(itemsTotal){

itemsTotal.innerText = "₹" + sum;

}

if(total){

let finalTotal = 0;

if(sum > 0){

finalTotal = sum + 50 - 100;

}

total.innerText = "₹" + finalTotal;

}

}

loadCart();

// REMOVE ITEM
function removeItem(id){

let index = cart.indexOf(id);

if(index > -1){

cart.splice(index,1);

}

localStorage.setItem("cart", JSON.stringify(cart));

loadCart();

updateCartCount();

}

// ================= CHECKOUT =================

function placeOrder(){

let name = document.getElementById("cname").value;

let address = document.getElementById("caddress").value;

let phone = document.getElementById("cphone").value;

if(name === "" || address === "" || phone === ""){

alert("Please fill all details");

return;

}

if(cart.length === 0){

alert("Cart is empty");

return;

}

alert("🎉 Order placed successfully!");

localStorage.removeItem("cart");

window.location.href = "index.html";

}

// ================= TRAINER INFO =================

function trainerInfo(name){

alert(

name + " is one of our expert fitness trainers."

);

}

// ================= JOIN PROGRAM =================

function joinProgram(){

let loggedIn = sessionStorage.getItem("loggedIn");

if(loggedIn !== "true"){

alert("Please login first");

window.location.href = "login.html";

}

else{

window.location.href = "membership.html";

}

}

// ================= GALLERY FILTER =================

function filterGallery(category){

let items = document.querySelectorAll(".gallery-item");

items.forEach(item=>{

if(

category === "all" ||

item.classList.contains(category)

){

item.style.display = "block";

}

else{

item.style.display = "none";

}

});

}
// ================= LEARN MORE =================

function learnMore(page){

window.location.href = page;

}

// ================= JOIN TODAY =================

function joinToday(){

let loggedIn = sessionStorage.getItem("loggedIn");

if(loggedIn === "true"){

window.location.href = "membership.html";

}

else{

alert("Please login first!");

window.location.href = "login.html";

}

}
function buyNow(id){

addToCart(id);

window.location.href = "cart.html";

}