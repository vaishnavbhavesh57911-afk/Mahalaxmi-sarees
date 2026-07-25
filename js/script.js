// Welcome Message
console.log("Welcome to Mahalaxmi Sarees Website");

// Smooth Scroll
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
    });
});

// Product Button
const buttons = document.querySelectorAll(".card button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Product Details feature coming soon!");
    });
});
const searchBox = document.getElementById("searchBox");

const categoryFilter = document.getElementById("categoryFilter");


const products = document.querySelectorAll(".product-card");



function filterProducts(){


let searchValue = searchBox.value.toLowerCase();

let categoryValue = categoryFilter.value;



products.forEach(product=>{


let name = product.querySelector("h3")
.innerText
.toLowerCase();


let category = product.dataset.category;



if(
(name.includes(searchValue)) &&
(categoryValue=="all" || category==categoryValue)
)

{

product.style.display="block";

}

else{

product.style.display="none";

}


});


}



searchBox.addEventListener(
"keyup",
filterProducts
);



categoryFilter.addEventListener(
"change",
filterProducts
);