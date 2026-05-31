let guessnum = document.getElementById('num');
let guessbutton = document.getElementById('butt');
let result = document.getElementById('result');
let newGame = document.getElementById('new');
let attempt = 0;
let span = document.getElementById('span');
let g = Math.floor(Math.random()*10)+1;
guessbutton.addEventListener('click', function(){
    attempt+=1;
    

    if(attempt<=3){
        span.textContent=attempt;
    if(Number(guessnum.value)>g){
        result.textContent= "Too High!"
    }else if(Number(guessnum.value)<g){
        result.textContent = "Too Low!"
    }else{
        result.textContent = "🎉 🎉 Congratulations! You won! 🎉 🎉";
        result.className = "alert alert-success";
        document.querySelector('.card').classList.add('shadow-lg');
          confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
    });
    };}else{
        alert("Trial ended")
    }
    
});
newGame.addEventListener('click', function(){
    g = Math.floor(Math.random()*10)+1;
    attempt = 0;
    span.textContent=attempt;
    guessnum.value="";
    result.textContent="waiting for your guess...";
})
