import login from "./login.js";
import register from "./register.js";

const anchs=document.querySelectorAll("a");
let div=document.getElementById("root");

let objpaths={
    "/login":login,
    "/register":register
}


anchs.forEach((a)=>{
    a.addEventListener("click",(e)=>{
    e.preventDefault()
    let path=e.target.pathname;
    history.pushState(null,"",path)
    // console.log(div);

    div.innerHTML=objpaths[path]();
    })
})

window.addEventListener('popstate',_=>{
    let path=location.pathname;
    if(path=='/new_js_project/index.html'){
        div.innerHTML="";
    }
    else{
        div.innerHTML=objpaths[path]();
    }
})