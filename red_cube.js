let red = document.getElementById("red")
 let count = 0
 let vid = document.getElementById("video")
red.addEventListener('mouseover',()=>{
    let rnd1 =  Math.floor(Math.random()*350 + 1)
    let rnd2 =  Math.floor(Math.random()*500 + 1)
    red.style.top=rnd2+'px'
    red.style.left=rnd1+'px'
})
red.addEventListener('click',()=>{
   
    
    count++
    if (count == 2) {
        alert("I told you")
        vid.style.display ="block"
        vid.play()
        setTimeout(() => {
            vid.style.display ="none"
        }, 5000);
        count = 0
    }else{
        alert("don't touch me")
        


    }
})




