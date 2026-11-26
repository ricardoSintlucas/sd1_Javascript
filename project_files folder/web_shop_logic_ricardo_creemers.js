const data = {
    store: {
        puppy1: {
            price: 0.60,
            stock: 5
        },
        puppy2: {
            price: 0.37,
            stock: 8
        },
        puppy3: {
            price: 0.65,
            stock: 6
        },
    },
    cart: {
        puppy1: {
            number: 0,
        },
        puppy2: {
            number: 0,
        },
        puppy3: {
            number: 0,
        },
    }
};

document.addEventListener("DOMContentLoaded", (event) => {
    console.log("Dom elements are loaded");
    loaded();
});

function loaded(){
    console.log("Is loaded");
    updateStore("puppy1");
    updateStore("puppy2");
    updateStore("puppy3");
}

function updateStore(product){

    document.getElementById(product+"-price").innerText = "price: €"+ data.store[product].price.toFixed(2);

    if(data.store[product].stock <=0){
        document.getElementById(product+"-stock").innerText = "Out of stock!";
    }else{
        document.getElementById(product+"-stock").innerText = "amount: "+ data.store[product].stock;
    }
}


function buyProduct(product){
    if(data.store[product].stock >0){
        console.log(data.store[product].stock);
        data.store[product].stock -= 1;
        data.cart[product].number += 1;
        console.log(data.cart[product].number);
    }
    cart();
}

function cart(){
    //console.log("product added to cart");

    document.getElementById("cart-text").innerText = "";

    if(data.cart.puppy1.number > 0){
        const para = document.createElement("p");
        para.innerText = data.cart.puppy1.number
            + " "
            + "Puppy 1"
            + " * €"
            + data.store.puppy1.price.toFixed(2)
            + " = €"
            + (data.cart.puppy1.number*data.store.puppy1.price).toFixed(2);
        document.getElementById("cart-text").appendChild(para);
    }

    if(data.cart.puppy2.number > 0){
        const para = document.createElement("p");
        para.innerText = data.cart.puppy2.number
            + " "
            + "Puppy 2"
            + " * €"
            + data.store.puppy2.price.toFixed(2)
            + " = €"
            + (data.cart.puppy2.number*data.store.puppy2.price).toFixed(2);
        document.getElementById("cart-text").appendChild(para);
    }

    if(data.cart.puppy3.number > 0){
        const para = document.createElement("p");
        para.innerText = data.cart.puppy3.number
            + " "
            + "Puppy 3"
            + " * €"
            + data.store.puppy3.price.toFixed(2)
            + " = €"
            + (data.cart.puppy3.number*data.store.puppy3.price).toFixed(2);
        document.getElementById("cart-text").appendChild(para);
    }

    document.getElementById("total-price").innerText =
                "€" + (data.cart.puppy1.number*data.store.puppy1.price +
                        data.cart.puppy2.number*data.store.puppy2.price +
                        data.cart.puppy3.number*data.store.puppy3.price).toFixed(2);

    loaded();
}






