const path = new URLSearchParams(window.location.search)

let id = Number(path.get("id"))
let card = null
let data = products
let wrapper = document.querySelector(".chair__wrapper")

for (let i = 0; i < data.length; i++) {
    if (data[i].id === id) {
        card = data[i]
    }
}

if (!card) {
    console.log("Tovar to'pilmadi❌")
} else {
   wrapper.innerHTML += `
    <div class="img-box">
        <img src="${card.img}" alt="">
    </div>

    <div class="detail">
        <h1 class="title">${card.name}</h1>

        <div class="stars">
            <i class="fa-solid fa-star star"></i>
            <i class="fa-solid fa-star star"></i>
            <i class="fa-solid fa-star star"></i>
            <i class="fa-solid fa-star star"></i>
            <span class="spanstar">(22)</span>
        </div>

        <div class="narx">
            <span class="price">$${card.price}</span>
            <span class="oldprice">$${card.oldPrice}</span>
        </div>

       <button class="add__btn" type="submit">Add to cart</button>

<div class="details__info">
  <h4 class="info__title">About</h4>
  <p class="info__txt">Crafted from high-quality genuine leather, this black leather pouch combines durability with a sleek, minimalist design. Its compact size makes it perfect for carrying everyday essentials like cards, cash, keys, or small accessories. The smooth finish and sturdy stitching ensure long-lasting use, while the timeless black color complements any style—whether casual or formal. Ideal for daily use or as a thoughtful gift.</p>
</div>
       
    </div>
    `
}

const btn = document.querySelector(".add__btn")

btn.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || []

    cart.push(card)

    localStorage.setItem("cart", JSON.stringify(cart))

    window.location.href = "/cart/cart/cart.html"
})