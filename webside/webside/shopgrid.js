
 

const select2 = document.querySelector(`.sort-select`)
const select = document.querySelector('.select')
const ul = document.querySelector('.cards')
const search = document.querySelector('.searchh')


/*
select.addEventListener('change', function () {
    return render(products.filter(function (match) {
        return match.name.includes(select.value)
    }))
})

function renderGenres(genres) {
    return genres.map(j => `<div class="tag">${j}<div>`).join("")
}*/


select2.addEventListener('change', function () {

  let sortedsel = products;

  if (select2.value === 'a-z') {
    sortedsel.sort((a, z) => z.name.toLowerCase() > a.name.toLowerCase() ? -1 : 1);

  }

  else if (select2.value === 'z-a') {
    sortedsel.sort((a, z) => z.name.toLowerCase() > a.name.toLowerCase() ? 1 : -1);
  }


  render(sortedsel);
});

search.addEventListener('input', function () {


  const kichkina = search.value.toLowerCase();

  let serfiltered = products.filter(function (searrch) {
    return searrch.name.toLowerCase().includes(kichkina);
  })

  render(serfiltered);

})

render(products)

function render(array) {

    ul.innerHTML = ``



    console.log(array);
    array.map(function (element, index, array) {
        

        ul.innerHTML += `
       <a class="more" href="./detailss.html?id=${element.id}">
         <li class="cards__list">
         <div class="img__wrapper">
          <img class="img__item" src="${element.img}">
         </div>
         <p class="p__card1">${element.name}</p>
          <span>🟠🟣🟢</span>
          <div class="div__card">
          <h6 class="h6__card">$${element.price}.00</h6><del class="del__card">$${element.oldPrice}.00</del>
        </div>
</a>

    `
       
    })

}
render(products)