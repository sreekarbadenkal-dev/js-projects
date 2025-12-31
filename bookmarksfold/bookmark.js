let newurl='';
let inp=document.querySelector('.operations input')
let addbookmarkbtn=document.querySelector('.operations button[name="addbookmark"]')
let removeallbtn=document.querySelector('.operations button[name="removeall"]')
let bookmarklist=document.querySelector('.bookmarklist ul')



// Load existing bookmarks from localStorage on page load
let bookmarksexsist = JSON.parse(localStorage.getItem('bookmarks')) || [];
bookmarksexsist.forEach(url => displayBookmarks(url));
console.log(localStorage);


inp.addEventListener('input',e=>{
    newurl=e.target.value;
})

let urllike= /^(http:\/\/|https:\/\/)?(www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/;


// Add bookmark button click event
addbookmarkbtn.addEventListener('click',e=>{
    e.preventDefault();
    if(!urllike.test(newurl)){
        alert('Please enter a valid URL (http, https, or www)');
    }
    else{
        let displayUrl = newurl;

        if (displayUrl.startsWith('http://')) displayUrl = displayUrl.slice(7);
        else if (displayUrl.startsWith('https://')) displayUrl = displayUrl.slice(8);


        bookmarksexsist.push(displayUrl);
        localStorage.setItem('bookmarks', JSON.stringify(bookmarksexsist));
        console.log(localStorage);

        displayBookmarks(displayUrl);
    }
})

// Remove all bookmarks button click event
removeallbtn.addEventListener('click',e=>{
    e.preventDefault();
    let res=prompt('Are you sure you want to remove all bookmarks? Type YES to confirm:')

    if(res==='YES'){
            bookmarklist.innerHTML = '';
            bookmarksexsist = [];
            localStorage.removeItem('bookmarks');
    }
})



bookmarklist.addEventListener('click',e=>{
                if(e.target.name==='edit'){
                    let updatedurl=prompt('Enter the updated URL:');
                    if(urllike.test(updatedurl)){
                        
                        let displayUpdated = updatedurl;
                        
                        if (displayUpdated.startsWith('http://')) displayUpdated = displayUpdated.slice(7);
                        else if (displayUpdated.startsWith('https://')) displayUpdated = displayUpdated.slice(8);

                        e.target.parentElement.previousElementSibling.firstChild.href=`https://${displayUpdated}`

                        
                        e.target.parentElement.previousElementSibling.firstChild.textContent=displayUpdated

                        // console.log(e.target.parentElement.previousElementSibling.firstChild.href)
                        
                    }
                }

            if(e.target.name==='delete'){
                e.target.parentElement.parentElement.remove();
                bookmarksexsist = bookmarksexsist.filter(url=>url!==e.target.parentElement.previousElementSibling.firstChild.textContent)
                localStorage.setItem('bookmarks', JSON.stringify(bookmarksexsist));

            }
            })







// Function to display a bookmark
function displayBookmarks(displayUrl){
        let newbookmark=document.createElement('li');
 


        newbookmark.innerHTML=`
            <span><a href="https://${displayUrl}" target="_blank">${displayUrl}</a></span>
            <span>
            <button name="edit">Edit</button>
            <button name="delete">Delete</button>
            </span>
        `
        bookmarklist.append(newbookmark)
}
