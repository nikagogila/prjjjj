let btns = document.querySelector("#btns");
let cont = document.querySelector("#cont");
let all = document.querySelector("#all");

let logout  =document.querySelector("#logout")


logout.addEventListener("click", ()=>{
    localStorage.removeItem("token")
})

all.addEventListener("click", () => {
  fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
    .then((resp) => resp.json())
    .then((data) => displayProducts(data));
});

fetch("https://restaurant.stepprojects.ge/api/Categories/GetAll")
  .then((resp) => resp.json())
  .then((data) => displayBtns(data));

function displayBtns(arr) {
  arr.forEach((el) => {
    // btns.innerHTML += `<button>${el.name}</button>`
    let btn = document.createElement("button");
    btn.classList.add("menu-card__button");
    btn.innerHTML = el.name;
    btn.addEventListener("click", () => {
      fetch(
        `https://restaurant.stepprojects.ge/api/Categories/GetCategory/${el.id}`,
      )
        .then((resp) => resp.json())
        .then((data) => displayProducts(data.products));
    });

    btns.appendChild(btn);
  });
}

fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
  .then((resp) => resp.json())
  .then((data) => displayProducts(data));

function displayProducts(arr) {
  cont.innerHTML = "";
  arr.forEach((el) => {
    let card = document.createElement("div");
    card.classList.add("menu-card");
    card.innerHTML = `<img 
    src="${el.image}" 
    alt="Som tam papaya salad"
    class="menu-card__image"
  >

  <div class="menu-card__body">
    <div class="menu-card__header">
      <h3 class="menu-card__title">${el.name}</h3>
      <span class="menu-card__price">${el.price}</span>
    </div>

    <div class="menu-card__badges">
      <span class="badge badge--veg">${el.vegetarian ? "vegetarian" : "not vegetarian"}</span>
  
      <span class="badge badge--no-nuts">${el.nuts ? "with nuts" : "without nuts"}</span>
    </div>

  
  </div>`;
    let addCartBtn = document.createElement("button");
    addCartBtn.innerHTML = "Add to cart";
    addCartBtn.classList.add("menu-card__button");
    addCartBtn.addEventListener("click", () => {
      console.log(el.id, el.price, 1);
      if (
        localStorage.getItem("token") != null &&
        localStorage.getItem("token") != undefined
      ) {
        fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            quantity: 1,
            price: el.price,
            productId: el.id,
          }),
        })
          .then((resp) => resp.json())
          .then((data) => console.log(data));
      } else {
        alert("you need to sign in");
      }
    });

    card.appendChild(addCartBtn);
    cont.appendChild(card);
  });
}
