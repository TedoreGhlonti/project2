let apiUrl = 'https://restaurant.stepprojects.ge/api';
let main_products_container = document.querySelector('.main_products_container');
let nuts_check = document.querySelector('.nuts_check');
let vegan_check = document.querySelector('.vegan_check');
let spiciness_check = document.querySelector('.spiciness_check');
let filter_btn = document.querySelector('.filter_btn');
let reset_btn = document.querySelector('.reset_btn');
let rangeValueSpan = document.getElementById('range-value');
let btn = document.querySelector('.btn_2')
let productsArray = []

getAllProducts()
function getAllProducts() {
    fetch(`${apiUrl}/Products/GetAll`, {
        method: "GET",

    }).then((response) => {
        return response.json()
    }).then((resBody) => {
        productsArray = resBody
        genProductsAll()
        console.log(productsArray)
    }).catch((err) => {
        console.error(err)
    })

}


function genProductsAll() {
    let empty = '';

    for (let i = 0; i < productsArray.length; i++) {
        empty +=
            `
        <div class="card_box">
        <img src="${productsArray[i].image}">
        <h5><b>${productsArray[i].name}</b></h5>
        <p>Spiciness: ${productsArray[i].spiciness}</p>
        <div class="nuts_vegan">
        <p><label><input type="radio"${productsArray[i].nuts == true ? "checked" : ""}>nuts<p>
        <p><label><input type="radio"${productsArray[i].vegeterian == true ? "checked" : ""}>vegetarian<p>
        </div>
        <div class="btn_price">
        <h3><b>${productsArray[i].price}$</b></h3>
         <button class="btn_1" onclick="addToCart(${productsArray[i].id})">add card</button>
        </div>
        </div>

         `
    }

    main_products_container.innerHTML = empty;


}

btn.addEventListener('click', getAllProducts)



let container = document.querySelector('.main_bar_container')
let categoriesArray = []

getAllCategories()
function getAllCategories() {
    fetch(`${apiUrl}/Categories/GetAll`, {
        method: "GET",

    }).then((res) => {
        return res.json()
    }).then((resbody) => {
        categoriesArray = resbody
        getCategoriesAll()
        console.log(categoriesArray)
    }).catch((err) => {
        console.error(err)
    })

}

function getCategoriesAll() {
    let empty1 = ''

    for (let i = 0; i < categoriesArray.length; i++) {
        let activeClass = ''

        if (i === 0) {
            activeClass = 'salad_btn'
        }
        empty1 +=

            `
    <button class="salad_btn ${activeClass}" onclick="getCategoryProducts(${categoriesArray[i].id})">
        ${categoriesArray[i].name}
    </button>

`

        container.innerHTML = empty1



    }
}




async function getCategoryProducts(id) {
    try {
        let res = await fetch(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`)
        let data = await res.json();
        displayProducts(data.products);
    } catch (error) {
        console.error(error);
    }
}


let categoryContainer = document.querySelector('.categories_container')

categoryContainer.addEventListener('click', (event) => {

    if (event.target.classList.contains('salad')) {


        document.querySelectorAll('.salad').forEach(btn => btn.classList.remove('salad_btn'))
        event.target.classList.add('salad_btn')


        let categoryId = event.target.getAttribute('data-id')
        getCategoryProducts(categoryId);
    }
});


function displayProducts(productsArray) {
    let productsContainer = document.querySelector('.main_products_container');
    let product = '';

    for (let i = 0; i < productsArray.length; i++) {
        let item = productsArray[i];

        product += `
        <div class="product_box">
        <img src="${productsArray[i].image}">
        <h5><b>${productsArray[i].name}</b></h5>
        <p>Spiciness: ${productsArray[i].spiciness}</p>
        <div class="nuts_vegan">
        <p><label><input type="radio"${productsArray[i].nuts == true ? "checked" : ""}>nuts<p>
        <p><label><input type="radio"${productsArray[i].vegeterian == true ? "checked" : ""}>vegetarian<p>
        </div>
        <div class="btn_price">
        <h3><b>${productsArray[i].price}$</b></h3>
        <button class="btn_1" onclick="addToCart(${productsArray[i].id})">add card</button>
        </div>
        </div>
        `
    }
    productsContainer.innerHTML = product;
}


spiciness_check.addEventListener('input', function() {
    rangeValueSpan.innerText = spiciness_check.value;
});


filter_btn.addEventListener('click', async function() {
    let spiceLevel = spiciness_check.value
    let isVegan = vegan_check.checked
    let noNuts = nuts_check.checked
    let filteredUrl = apiUrl + "/Products/GetFiltered?"
    
    
    filteredUrl = filteredUrl + "vegeterian=" + isVegan


    if (noNuts === true) {
        filteredUrl = filteredUrl + "&nuts=false"
    }

 
    if (spiceLevel > 0) {
        filteredUrl = filteredUrl + "&spiciness=" + spiceLevel;
    }

    try {
        let res = await fetch(filteredUrl)
        let data = await res.json()
    
        displayProducts(data)
    } catch (error) {
        console.error(error)
    }
});

    reset_btn.addEventListener('click', function() {
    vegan_check.checked = false
    nuts_check.checked = false
    spiciness_check.value = 0
    rangeValueSpan.innerText = "0"
    getAllProducts(); 
});

async function addToCart(id) {
    try {
        let response = await fetch(`${apiUrl}/Baskets/AddToBasket`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                productId: id,
                quantity: 1
            })
        });

        if (response.ok) {
            alert("added to cart!"); 
            
        }
    } catch (error) {
        console.error(error)
    }
}














