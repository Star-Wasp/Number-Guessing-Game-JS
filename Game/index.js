// Redirecting to level select page after start buton is pressed
$(".start").click(function() {
    window.location.href = "levels.html"
});

// Redirecting to gameplay page with level selection parameter
$(".easy").click(function() {
    window.location.href = "game.html?level=easy";
});

$(".medium").click(function() {
    window.location.href = "game.html?level=medium";
});

$(".hard").click(function() {
    window.location.href = "game.html?level=hard";
});

// Saving the url parameters
var url = window.location.search
var params = new URLSearchParams(url)

// Selectiong level
var selectedLevel = params.get('level')

// Setting number of lives/guesses
let lives;
if (selectedLevel === "easy") {
    lives = 10;
} else if (selectedLevel === "medium") {
    lives = 7;
} else if (selectedLevel === "hard") {
    lives = 5;
}

// Selecting random number for user to guess
var randomNumber = Math.floor(Math.random() * 100) + 1;

// Setting game start variable
var gameOn = true;

$(".submit").click(function(event) {
    // Stop page from reloading
    event.preventDefault();

    // Return if the game is over
    if (!gameOn) return;
    // Convert user guess into num and storing in variable
    var userGuess = Number($(".guess").val());

    //Checking user guess against random number
       if (userGuess === randomNumber) {
        $("h1").text("Well done! You won!");
        $("h2").text(`And you had ${lives} guesses left!`); 
        gameOn = false
    } else {
        // Decrease lives by 1
        lives--;

        // Check if user has lives left
        if (lives === 0) {
            $("h1").text("Game over");
            $("h2").text(`The number was: ${randomNumber}`);
            gameOn = false;
        // If user has lives left check if answer was too low or too high and give feedback      
        } else {
            if (userGuess > randomNumber) {
                $("h1").text("Too high!")
            } else {
                $("h1").text("Too low!")                
            }
            $("h2").text(`You have ${lives} guesses left`)
        }
    }
});

// Return to index if MAIN MENU button pressed
$(".home").click(function() {
    window.location.href = "index.html"
});

// Reset game if RESET GAME button pressed
$(".reset").click(function() {
    location.reload();
})