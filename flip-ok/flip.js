
let img=document.images
console.log(img);

let i=0
setInterval(()=>{
     setTimeout(()=>{
        img[i].src="./sage.webp"
   },1000);
    setTimeout(()=>{
        img[i].src="./normal.webp"
    },2000);
        i++;
    if(i==img.length)
        i=0;
},2400);