
async function getdata() {
    let res= await fetch('https://fakestoreapi.com/products')
    let data= await res.json();
    let bdy=document.querySelector('body');
    data.sort((a,b)=>a.category.localeCompare(b.category));
    data.forEach(e => {
        let product=document.createElement('div');
        product.className='product';
        product.name=e.category+e.title;
        product.innerHTML=`   
        <div class="image">
            <img src="${e.image}" alt="">
        </div>
        <div class="info">
            <div name="title">Title: ${e.title}</div>
            <div name="price">Price: ${e.price}$</div>
            <div name="category">Category: ${e.category}</div>
        </div>`
        bdy.appendChild(product);
    });

}
getdata();


let srch=document.querySelector('.search input');
let products=document.getElementsByClassName('product');
console.log(products);

srch.addEventListener('input',e=>{
    console.log(e.target.value);
    
    let val=e.target.value.toLowerCase();
    for(let product of products){
        if(!product.name.toLowerCase().includes(val)){
            product.style.display='none';
        }
        else{
            product.style.display='flex';
        }
    }
});