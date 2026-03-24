const textDisplay = document.getElementById("textDisplay");
const textInput = document.getElementById("textInput");
const startBtn = document.getElementById("startBtn");

const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const timeDisplay = document.getElementById("time");

let timer = 60;
let timeLeft = timer;
let interval = null;

let originalText = "Typing fast is a very important skill for every student who wants to become successful in coding and in the future. Practice daily and your speed will improve automatically.";

startBtn.onclick = function(){
    textDisplay.innerText = originalText;
    textInput.disabled = false;
    textInput.value = "";
    textInput.focus();
    timeLeft = timer;
    timeDisplay.innerText = timeLeft;

    interval = setInterval(updateTimer,1000);
}

function updateTimer(){
    timeLeft--;
    timeDisplay.innerText = timeLeft;

    if(timeLeft == 0){
        clearInterval(interval);
        calculateResult();
        textInput.disabled = true;
    }
}

textInput.addEventListener("input",function(){
    let typedText = textInput.value;

    let correct = 0;

    for(let i=0;i<typedText.length;i++){
        if(typedText[i] === originalText[i]){
            correct++;
        }
    }

    let accuracy = Math.floor((correct / typedText.length) * 100);
    if(!accuracy) accuracy = 0;

    accuracyDisplay.innerText = accuracy;

    let words = typedText.length / 5;
    let wpm = Math.floor(words / (timer/60));
    wpmDisplay.innerText = wpm;
});

function calculateResult(){
    alert("Test Completed!");
}