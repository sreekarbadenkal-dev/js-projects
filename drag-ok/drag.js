    //drag logic
    let drag=false,isdragging=false;
    let ele=null
    let offsetx=0,offsety=0;
    let startx=0, starty=0;


    document.addEventListener('mousedown', e=>{
        if (e.target.matches('input, textarea, .close')) return;
        ele=e.target.closest('.header,.inputtext,.image,.card,.footer')
        if(!ele) return;

        drag=true;

        const rect=ele.getBoundingClientRect();
        offsetx=e.clientX-rect.left;
        offsety=e.clientY-rect.top; 

        startx=e.clientX;
        starty=e.clientY;
        isdragging=false;
    })


    document.addEventListener('mouseup',(e)=>{
            drag=false
            //console.log(drag);
            ele=null
            isdragging=false
        })


    document.addEventListener('mousemove',(e)=>{


        const dx = Math.abs(e.clientX - startx);
        const dy = Math.abs(e.clientY - starty);
        if (dx > 5 || dy > 5) {
            isdragging = true;
        }

        // console.log(e.clientX,e.clientY)

        if(!drag||!ele||!isdragging) return;

        if(drag){
        ele.style.left=`${e.clientX-offsetx}px`
        ele.style.top=`${e.clientY-offsety}px`

        }} )


        //multiple element add buttons

        let nextx=[0,0,0,0,0],nexty=[0,0,0,0,0]
        document.addEventListener('click', e=>{

            const target=e.target;
            if(target.id==='addHeader'){
                const addheader=document.createElement('div');
                addheader.className='header';
                addheader.innerHTML= `<span class="close" role="button" aria-label="Close element">❌</span><h1 contenteditable="true">Enter header</h1>`;
                addheader.style.left=`${nextx[0]}px`;
                addheader.style.top=`${nexty[0]+100}px`;
                document.body.appendChild(addheader);
                nextx[0]+=10;
                nexty[0]+=10;
            }
            if(target.id==='addFooter'){
                const addfooter=document.createElement('div');
                addfooter.className='footer';
                addfooter.innerHTML= `<span class="close" role="button" aria-label="Close element">❌</span><footer contenteditable="true">Enter footer</footer>`;
                addfooter.style.left=`${nextx[1]}px`;
                addfooter.style.top=`${nexty[1]+600}px`;
                document.body.appendChild(addfooter);
                nextx[1]+=10;
                nexty[1]+=10;
            }

            if(target.id==='addText'){
                const addinputtext=document.createElement('div');
                addinputtext.className='inputtext';
                addinputtext.innerHTML= `<span class="close" role="button" aria-label="Close element">❌</span><textarea contenteditable="true">Enter Text</textarea>`;
                addinputtext.style.left=`${nextx[2]}px`;
                addinputtext.style.top=`${nexty[2]+300}px`;
                document.body.appendChild(addinputtext);
                nextx[2]+=10;
                nexty[2]+=10;
            }

             if(target.id==='addImage'){
                const addinputtext=document.createElement('div');
                addinputtext.className='image';
                addinputtext.innerHTML= ` <div class="upper">
            <span class="close" role="button" aria-label="Close element">❌</span><input type="text" placeholder="Enter the image url"></div><img src="" alt="" >`;
                addinputtext.style.left=`${nextx[3]+500}px`;
                addinputtext.style.top=`${nexty[3]+300}px`;
                document.body.appendChild(addinputtext);
                nextx[3]+=10;
                nexty[3]+=10;
            }

              if(target.id==='addCard'){
                const addinputtext=document.createElement('div');
                addinputtext.className='card';
                addinputtext.innerHTML= `<div class="upper">
            <span class="close" role="button" aria-label="Close element">❌</span>
            <input type="text" placeholder="Enter the image url">
            <img src="" alt="" >
            </div>
            <textarea>Enter card details</textarea>`;
                addinputtext.style.left=`${nextx[4]+1000}px`;
                addinputtext.style.top=`${nexty[4]+300}px`;
                document.body.appendChild(addinputtext);
                nextx[4]+=10;
                nexty[4]+=10;
            }
        })

        //image url input logic
        document.addEventListener('change', e=>{
                if(!e.target.matches('.image input'))return;
                const imageInput = e.target.closest('.image');
                imageInput.querySelector('img').src = e.target.value;
        })
        document.addEventListener('change', e=>{
                if(!e.target.matches('.card input'))return;
                const imageInput = e.target.closest('.card');
                imageInput.querySelector('img').src = e.target.value;
                e.target.remove()
        })

        // close element logic
        document.addEventListener('click', e => {
        if (!e.target.matches('.close')) return;

        e.target
        .closest('.header,.inputtext,.image,.card,.footer')
        ?.remove();
         });
