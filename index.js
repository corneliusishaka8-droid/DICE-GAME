// --- First Dice (Image at index 0) ---
var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomDICE = "dice" + randomNumber1 + ".png"; // e.g., "dice1.png"
var randomimgsorce = "images/" + randomDICE; // e.g., "images/dice1.png"

// Get the first <img> element and set its src attribute
var random = document.querySelectorAll("img")[0]; // FIX: "img"
random.setAttribute("src", randomimgsorce);


// --- Second Dice (Image at index 1) ---
var randomNumber2 = Math.floor(Math.random() * 6) + 1;
var randomDICE2 = "dice" + randomNumber2 + ".png"; // Use a new variable for the second file name
var randomimgsorce2 = "images/" + randomDICE2; // e.g., "images/diceX.png"

// Get the second <img> element and set its src attribute
var pic = document.querySelectorAll("img")[1].setAttribute("src", randomimgsorce2); // FIX: "img" and use randomimgsorce2
// --- Determine the Winner ---
if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
} else if (randomNumber2 > randomNumber1) {
    document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
} else {
    document.querySelector("h1").innerHTML = "It's a Draw!";
}