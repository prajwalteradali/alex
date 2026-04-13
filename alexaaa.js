// console.log(window);

 // console.log(window.location.href);

// console.log(window.location.port);


// window.close()


// let max-document.getElementById("btn") // max.addEventListener('click', ()=>{



//document.body.style.backgroundColor="red"



// })
let txt=document.getElementById("txt")
let btn=document.getElementById("btn")
btn.addEventListener('click',()=>{
lio(txt.value)
})
function lio(max) {
let speech=new SpeechSynthesisUtterance (max)
speechSynthesis.speak(speech)
}