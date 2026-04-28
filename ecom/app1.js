const likes = document.querySelectorAll(".like")
const like_count = document.querySelector(".like_count")

likes.forEach((el) => {
    el.addEventListener("click", () => {
        el.classList.toggle("clicked")
    })
})
