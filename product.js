
const displayImg =document.getElementById("display-img")
const product = document.querySelectorAll(".product")
const thumbnails = document.querySelectorAll(".thumbnail")
const cartContainer =document.getElementById("cartContainer")
//const cartArea = document.getElementById("cartArea")
//const cartIcon = document.getElementById("cart")


    const menuToggle = document.getElementById("menu-toggle");
    const menuClose = document.getElementById("menu-close");
    const mobileMenu = document.getElementById("mobile-menu");
    const overlay = document.getElementById("overlay");

    const cartBtn = document.getElementById("cart-btn");
    const cartDropdown = document.getElementById("cart-dropdown");
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");

    // Toggle mobile drawer
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.remove("-translate-x-full");
      overlay.classList.remove("hidden");
    });

    menuClose.addEventListener("click", () => {
      mobileMenu.classList.add("-translate-x-full");
      overlay.classList.add("hidden");
    });


    // Toggle cart dropdown
    cartBtn.addEventListener("click", () => {
      cartDropdown.classList.toggle("hidden");
    });

let currentIndex = 0
function imgShow(index){
    const imgSrc = thumbnails[index].getAttribute("data-large")
    displayImg.classList.add("opacity-0") //Fade out
    setTimeout(()=>{
        displayImg.src = imgSrc

        displayImg.classList.remove("opacity-0") // Fade in
    }, 300)
}

const previousImage = document.getElementById("previous")
previousImage.addEventListener("click", ()=>{
    currentIndex = (currentIndex -1 + thumbnails.length) % thumbnails.length // 3%4 ==3 => Return to index[3] (last image) on reaching 0 (first image)
    imgShow(currentIndex)
})

const nextImage = document.getElementById("next")
nextImage.addEventListener ("click", ()=>{
    currentIndex = (currentIndex +1) % thumbnails.length //4%4 ==0 =>Return to index 0 on reaching index 3
    imgShow(currentIndex)
})

thumbnails.forEach((thumbnail, index) =>{
    thumbnail.addEventListener("click", (e)=>{
    currentIndex = index;
    imgShow(currentIndex)
    displayImg.style.display = "block"
    })
})

const itemNumber = document.getElementById("item-number") 
const increaseItem = document.getElementById("plus")
let counter = 0
increaseItem.addEventListener("click", ()=>{
    counter+=1;
    itemNumber.textContent = counter;
    }
)

const decreaseItem = document.getElementById("minus")
decreaseItem.addEventListener("click", ()=>{
    if (counter> 0){
        counter-=1;
        itemNumber.textContent = counter
    }
})
const checkout = document.getElementById("checkoutBtn")
const myCartItem = document.getElementById("myCartItem")
const addToCart = document.getElementById("addCart")

addToCart.addEventListener("click", ()=>{
    addCart(itemsForSale, counter)
})

let cart = JSON.parse(localStorage.getItem("cart")) || [ ]
const itemsForSale = {
    id: 1,
    name: "Fall Limited Edition Sneakers",
    image: "./images/image-product-thumbnail.jpg",
    price: 125
};

function addCart(product, quantity){
    if(quantity === 0)
        return;
       
    cartCount.textContent = quantity
    counter= 0
    itemNumber.textContent = counter
    cartCount.classList.remove("hidden")

    const inCart = cart.find(item => item.name === product.name)
    if(inCart){ 
        inCart.quantity+= quantity
    }
    else {
        cart.push({...product, quantity})    
}

updateCart();
}


function updateCart(){
    const checkoutBtn = document.getElementById("checkoutBtn")
    cartContainer.innerHTML= ""
 
   if (cart.length === 0){
        cartContainer.innerHTML= `<div class= " flex justify-center items-center text-gray-500 mt-12 font-bold"> Your cart is empty!
        </div>`
        checkoutBtn.classList.add("hidden")
        return;
        }
    checkoutBtn.classList.remove("hidden")

    cart.forEach(item => {
    const div = document.createElement("div")
    div.className = "flex justify-center items-start z-40"
               
    div.innerHTML= `<img src="${item.image}" alt="${item.name}" class="w-[5rem] h-[3rem] px-2 mt-4 object-cover rounded-xl">
    <div class= "flex flex-col mt-4">
    <span class="font-medium">${item.name}</span>
    <div class ="flex justify-around items-center text-sm text-gray-500 font-bold">
    <span>$${item.price} x ${item.quantity} </span>
    <span class = "font-bold text-black">$${item.price * item.quantity}</span>
    <img src="./images/icon-delete.svg" alt="delete" class="h-4 w-4 cursor-pointer  delete-btn" data-id ="${item.id}">
    </div>
    </div>
    `;
    cartContainer. appendChild(div)
    })
   
const deleteCart = document.querySelectorAll(".delete-btn")
deleteCart.forEach(btn =>{
    btn.addEventListener("click", (e)=>{
    const id =parseInt(e.target.getAttribute("data-id"))
    cart = cart.filter(item => item.id !==id)
    cartCount.textContent = 0;
    cartCount.classList.add("hidden")
    saveCart()
    updateCart();
})
})
 cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
cartCount.classList.remove("hidden")
saveCart()
}


function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart))
}

document.addEventListener("DOMContentLoaded", () => {
    updateCart()
})

const checkoutBtn = document.getElementById("checkoutBtn")
checkoutBtn.addEventListener("click", ()=>{
    alert("Items have been successfully checked-out")
})