// Grabbing HTML elements so JavaScript can control them
const menu = document.getElementById("menu");
const game = document.getElementById("game");
const result = document.getElementById("result");
const target = document.querySelector(".target");
// Gets a list of both <p> tags inside the #result box
const result_info = document.querySelectorAll("#result p");

const game_area = document.getElementById("game-area");
const game_info = document.querySelector("#game-info p");

// Game tracking variables
let click_remaining = 30;
let start_time;
let end_time;

// Runs when you click the start button on the main menu
function start() {
  // Hide menu and result screens, show the game screen
  menu.classList.add("hidden");
  game.classList.remove("hidden");
  result.classList.add("hidden");

  // Record the exact timestamp (in milliseconds) when the game starts
  start_time = Date.now();

  // Move the target to its first random spot
  updateLocation();
}

// Runs every time you click the target circle
function targetClick() {
  // Subtract 1 from the remaining targets
  click_remaining--;

  if (click_remaining > 0) {
    // Update the text at the top of the screen
    game_info.innerText = `Remaining ${click_remaining}`;
  } else if (click_remaining == 0) {
    // When 0 targets remain, update text and end the game
    game_info.innerText = `Remaining ${click_remaining}`;
    showResult();
  }

  // Jump the target to a new random location
  updateLocation();
}

// Calculates a random X and Y position inside the playable area
function updateLocation() {
  // Half the target's width (50px); used so the circle doesn't go off-screen
  const radius = target.offsetWidth / 2;

  // Pick a random horizontal (x) and vertical (y) spot inside the game area
  // Subtracting target width/height and adding radius keeps the whole circle inside the borders
  const x = Math.random() * (game_area.offsetWidth - target.offsetWidth) + radius;
  const y = Math.random() * (game_area.offsetHeight - target.offsetHeight) + radius;

  // Apply the new coordinates to the target's CSS
  target.style.left = x + "px";
  target.style.top = y + "px";
}

// Runs when all 30 targets have been clicked
function showResult() {
  // Hide the game screen and show the results box
  menu.classList.add("hidden");
  game.classList.add("hidden");
  result.classList.remove("hidden");

  // Record the finish timestamp
  end_time = Date.now();

  // Calculate total time elapsed in milliseconds
  let total_time = end_time - start_time;

  // Convert milliseconds to seconds (/ 1000) and round to 2 decimal places (.toFixed(2))
  result_info[0].innerText = `clicked 30 target(s) in ${(total_time/1000).toFixed(2)} seconds`;
  
  // Divide total time by 30 clicks to find average reaction speed per target
  result_info[1].innerText = `average clicking speed : ${(total_time / 30).toFixed(2)} ms`;
}