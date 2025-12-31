const cardsData = [
  {
    title: "MERN Full Stack Development Classroom",
    url: "https://media.geeksforgeeks.org/img-practice/banner/mern-full-stack-development-classroom-thumbnail.png?v=19630"
  },
  {
    title: "DevOps Live",
    url: "https://media.geeksforgeeks.org/img-practice/banner/devops-live-thumbnail.png?v=19630"
  },
  {
    title: "GATE Data Science and Artificial Intelligence",
    url: "https://media.geeksforgeeks.org/img-practice/banner/gate-data-science-and-artificial-intelligence-da-2024-thumbnail.png?v=19630"
  },
  {
    title: "GATE Crash Course 2024",
    url: "https://media.geeksforgeeks.org/img-practice/banner/gate-crash-course-2024-thumbnail.png?v=19630"
  },
  {
    title: "Complete Test Series for Product Companies",
    url: "https://media.geeksforgeeks.org/img-practice/banner/complete-test-series-product-companies-thumbnail.png?v=19631"
  },
  {
    title: "DSA to Development Coding Guide",
    url: "https://media.geeksforgeeks.org/img-practice/banner/dsa-to-development-coding-guide-thumbnail.png?v=19630"
  },
  {
    title: "Geeks Classes Live",
    url: "https://media.geeksforgeeks.org/img-practice/banner/geeks-classes-live-thumbnail.png?v=19630"
  },
  {
    title: "DSA Interview Preparation Classroom",
    url: "https://media.geeksforgeeks.org/img-practice/banner/dsa-interview-preparation-classroom-thumbnail.png?v=19631"
  },
  {
    title: "Complete Interview Preparation",
    url: "https://media.geeksforgeeks.org/img-practice/banner/complete-interview-preparation-thumbnail.png?v=19631"
  },
  {
    title: "Data Structures With Python",
    url: "https://media.geeksforgeeks.org/img-practice/banner/Data-Structures-With-Python-thumbnail.png?v=19631"
  }
];


//logic 1

let cards=document.querySelector('.cards')


let pgno=1;
let pagebuttons=document.querySelectorAll('.pageselect button')
let ind=0
console.log(cards,pagebuttons);

renderpage(pgno)

pagebuttons.forEach((bt)=>{
    bt.addEventListener('click',(e)=>{
        if(pgno<4 && e.target.id==='next')
          renderpage(++pgno)
        else if( pgno>1 && e.target.id==='prev' )
          renderpage(--pgno)
        else{
          pgno=parseInt(e.target.innerText)
          pgno=pgno?pgno:1
          renderpage(pgno)
        }
    })
})
function renderpage(pgno){
  
    console.log(pgno);

    endindex=cardsData.length>pgno*3-1?pgno*3-1:cardsData.length-1
    startindex=endindex-2
    cards.innerHTML=''
    for(let i=startindex;i<=endindex;i++){
      let card=document.createElement('div') 
      card.classList.add('card'); 
      card.innerHTML= `<div class="image"> <img src=${cardsData[i]?cardsData[i].url:"https://media.geeksforgeeks.org/img-practice/banner/mern-full-stack-development-classroom-thumbnail.png?v=19630"}> 
      <h3>${cardsData[i]?cardsData[i].title:"COURSE NOT FOUND"}</h3> </div>` 
      cards.append(card)
    }
}


//logic 2

// const cards = document.querySelector('.cards');
// const pageButtons = document.querySelectorAll('.pageselect button');

// let currentPage = 1;
// const ITEMS_PER_PAGE = 3;
// const MAX_PAGE = 3; // fixed UI pages

// renderPage(currentPage);

// pageButtons.forEach(button => {
//   button.addEventListener('click', () => {
//     if (button.id === 'next' && currentPage < MAX_PAGE) {
//       currentPage++;
//     } 
//     else if (button.id === 'prev' && currentPage > 1) {
//       currentPage--;
//     } 
//     else if (!isNaN(button.innerText)) {
//       currentPage = Number(button.innerText);
//     }

//     renderPage(currentPage);
//   });
// });

// function renderPage(page) {
//   cards.innerHTML = '';

//   const startIndex = (page - 1) * ITEMS_PER_PAGE;
//   const endIndex = startIndex + ITEMS_PER_PAGE;

//   for (let i = startIndex; i < endIndex && i < cardsData.length; i++) {
//     const card = document.createElement('div');
//     card.classList.add('card');

//     card.innerHTML = `
//       <img src="${cardsData[i].url}">
//       <h3>${cardsData[i].title}</h3>
//     `;

//     cards.appendChild(card);
//   }
// }