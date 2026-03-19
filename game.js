const buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
var gameRunning = false;
var level = 0;

$(document).on("keypress", function(event){
    if(!gameRunning){
        gameRunning = true;
        nextSequence();
    }
    
})

function nextSequence(){
    userClickedPattern = [];

    var randomNumber = Math.floor(Math.random() * 4);

    var randomChosenColour = buttonColors[randomNumber];

    gamePattern.push(randomChosenColour);

    $("." + randomChosenColour).fadeOut(100).fadeIn(100);

    level++;
    $("h1").text("Level " + level);
}



$(".btn").on("click", function(event){
    if(gameRunning){
        var id = event.target.id;
        handleButtonClick(id);
        playSound(id);
        animatePress(id);
        checkAnswer(userClickedPattern.length - 1);
    }
    
});

function handleButtonClick(id){
    var userChosenColor = id;
    userClickedPattern.push(userChosenColor);
    console.log(userClickedPattern);
}

function playSound(id){
    var audio = new Audio("./sounds/" + id + '.mp3');
    audio.volume = 0.1;
    audio.play();
}

function animatePress(currentColor){
    $("." + currentColor).addClass("pressed");

    setTimeout(function() {
        $("." + currentColor).removeClass("pressed"); 
    }, 100);
}

function checkAnswer(idx){
    if(userClickedPattern[idx] === gamePattern[idx]){
        correct();
    }
    else {
        gameOver();
    }
    
}

function correct(){
    if(userClickedPattern.length === gamePattern.length){
        setTimeout(function() {
            nextSequence();
        }, 1000);
    }
}

function gameOver(){
    var audio = new Audio("./sounds/wrong.mp3");
    audio.volume = 0.1;
    audio.play();

    $("body").addClass("game-over");
    setTimeout(function() {
        $("body").removeClass("game-over");
    }, 1000);

    $("h1").text("Game Over, Press Any Key to Restart");
    startOver();
}

function startOver(){
    gameRunning = false;
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
}

