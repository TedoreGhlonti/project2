let apiUrl = 'https://restaurant.stepprojects.ge/api';
let bascketContainer = document.querySelector('.bascket_container');



async function getBasketItems() {
    try {
        let response = await fetch(`${apiUrl}/Baskets/GetAll`)
        let data = await response.json()
        displayBasket(data)
    } catch (error) {
        console.error(error)
    }
}


getBasketItems()

function displayBasket(items) {
    let basketHtml = ''
    let overallTotal = 0

    let container = document.querySelector('.bascket_container')

    if (items.length === 0) {
        if (container) container.style.display = 'none'
        document.querySelector('h2').innerText = "Total: $0.00"
        return;
    }

    if (container) container.style.display = 'block'

    for (let item of items) {

        overallTotal += item.product.price * item.quantity;

        basketHtml += `
            <div class="cart_item">
            <div class="product_name_container">
            <img src="${item.product.image}">
            <h4 class="product_name">${item.product.name}</h4>
            </div>
            <div class="calculate">
            <div class="plus" onclick="changeQty(this, 1)"><span>+</span></div>
            <div class="count"><span><b>${item.quantity}</b></span></div>
            <div class="minus" onclick="changeQty(this, -1)"><span>-</span></div>
            </div>
            <div class="qty_price">
            <p>${item.product.price}$</p>
            <p>${item.product.price}$</p>
            </div>
               <button class="btn_remove" onclick="removeFromCart(${item.product.id})">Remove</button>
            </div>
        `;
    }

    if (container) {
        container.innerHTML = basketHtml;
    }

    let totalElement = document.getElementById('total-price')
    if (totalElement) {
        totalElement.innerHTML = `Total: <span class="total-amount">$${overallTotal.toFixed(2)}</span>`
    }
}

async function removeFromCart(id) {
    if (confirm("Remove this product?!")) {
        try {
            let response = await fetch(`${apiUrl}/Baskets/DeleteProduct/${id}`, {
                method: "DELETE"
            });

            if (response.ok) {
                getBasketItems()
            } else {
                alert("Could not remove!")
            }
        } catch (error) {
            console.error(error);
        }
    }
}

function changeQty(button, delta) {
    let countSpan = button.parentElement.querySelector('.count b')
    let currentQty = parseInt(countSpan.innerText);

    let newQty = currentQty + delta

 
    if (newQty < 1 || newQty > 50) return;

    countSpan.innerText = newQty
    updateOverallTotal();
}

function updateOverallTotal() {
    let total = 0;
    let items = document.querySelectorAll('.cart_item');
    for (let item of items) {
        let priceText = item.querySelector('p').innerText;
        let price = parseFloat(priceText.replace(/[^0-9.]/g, '')); 
        let qty = parseInt(item.querySelector('.count b').innerText);
        
        total += price * qty;
    }

    const totalSpan = document.querySelector('.total-amount');
    if (totalSpan) totalSpan.innerText = `$${total.toFixed(2)}`;
}




