let progressStep=document.querySelectorAll('.nodes')
let progressBar=document.querySelector('.line')
let title=document.querySelector('.progress h1')
let nextbut=document.getElementById('next')
let prevbut=document.getElementById('prev')

console.log(progressStep,progressBar,nextbut,prevbut,title.style.color);

let currentStep=0
let cent=0
nextbut.addEventListener('click',e=>{

    if(currentStep<progressStep.length){
        // progressStep[currentStep].classList.remove('unactive');
        progressStep[currentStep].classList.add('active');
        currentStep++;
        cent+=25
        
        progressBar.style.background=`linear-gradient(to right,blue ${cent}% , grey ${cent}%)` 
        console.log(currentStep,cent);
        changeh1(currentStep)
        
    }
})


prevbut.addEventListener('click',e=>{

    if(currentStep>0){
        
     
       
        currentStep--;
        progressStep[currentStep].classList.remove('active');
        // progressStep[currentStep].classList.add('unactive');

        cent-=25
      
        progressBar.style.background=`linear-gradient(to right,blue ${cent}% , grey ${cent}%)`
        changeh1(currentStep)

        console.log(currentStep,cent);
    }
})

function changeh1(currentStep){
    switch(currentStep)
    {
        case 0:{
            title.innerText = "Welcome";
            title.style.color = "hsl(210, 100%, 50%)"; // normal blue
            break;
        }
        case 1:{
            title.innerText = "Step 1 Completed";
            title.style.color = "hsl(210, 100%, 42%)"; // slightly darker
            break;
        }
        case 2:{
            title.innerText = "Step 2 Completed";
            title.style.color = "hsl(210, 100%, 34%)"; // darker
            break;
        }
        case 3:{
            title.innerText = "Step 3 Completed";
            title.style.color = "hsl(210, 100%, 26%)"; // very dark
            break;
        }
        case 4:{
            title.innerText = "Finish";
            title.style.color = "hsl(210, 100%, 18%)"; // darkest
            break;
        }
    }
}
