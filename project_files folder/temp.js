function loaded(){
    console.log("Is loaded");
}

function buyProduct(product){
    console.log(product +" added to cart");
    cart();
}

function cart(){
    console.log("Bought product");
}

document.addEventListener("DOMContentLoaded", (event) => {
    loaded();
});