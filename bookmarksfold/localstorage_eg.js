let inp=document.querySelector('input');
let inplist=[]


let showbut=document.querySelector('button[id="showalert"]');
let savebut=document.querySelector('button[id="Save"]');

savebut.addEventListener('click',e=>{
    e.preventDefault();
    inplist.push(inp.value);
    localStorage.setItem('username',JSON.stringify(inplist));
    console.log(localStorage);
    
})

showbut.addEventListener('click',e=>{
    e.preventDefault();
    console.log(JSON.parse(localStorage.getItem('username')),localStorage);
})