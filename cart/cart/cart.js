const wrapper = document.querySelector(".cart-item")
let cart = JSON.parse(localStorage.getItem("cart")) || []


function renderCart() {
    if (cart.length === 0) {
        wrapper.innerHTML = "<p>Cart is empty</p>"
        updateTotals()
        return
    }
   
    wrapper.innerHTML = ""
    
    cart.forEach((item, index) => {

    
        const itemTotal = item.price * (item.quantity || 1)
        
        wrapper.innerHTML += `
        <div class="cart-item" data-index="${index}">
            <div class="product">
                <img src="${item.img || './assets/default.jpg'}">
                <div>
                    <p>${item.name}</p>
                    <small>Size: XL</small>
                </div>
            </div>
            <span class="price">$${item.price}</span>
            <input class="qty" type="number" value="${item.quantity || 1}" min="1" data-index="${index}">
            <span class="item-total">$${itemTotal.toFixed(2)}</span>
        </div>
        `
    })
    

    document.querySelectorAll('.qty').forEach(input => {
        input.addEventListener('input', function() {
            const idx = parseInt(this.dataset.index)
            const newQty = parseInt(this.value) || 1
            cart[idx].quantity = newQty
            
          
            const newTotal = cart[idx].price * newQty
            const parentDiv = this.closest('.cart-item')
            parentDiv.querySelector('.item-total').textContent = `$${newTotal.toFixed(2)}`
            
          
            localStorage.setItem("cart", JSON.stringify(cart))
            updateTotals()
        })
    })
    
    updateTotals()
}
function updateTotals() {
    let subtotal = 0
    
    cart.forEach(item => {
        subtotal += item.price * (item.quantity || 1)
    })
    
    document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`
    document.getElementById("total").textContent = `$${subtotal.toFixed(2)}`
}


function clearCart() {
    localStorage.removeItem("cart")
    cart = []
    renderCart()
}


function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart))
    renderCart()
}

renderCart()


