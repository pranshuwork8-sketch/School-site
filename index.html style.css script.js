<!DOCTYPE html>
<html>
<head>
    <title>Wordle Game</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h1>WORDLE</h1>

<div id="board"></div>

<input type="text" id="guess" maxlength="5" placeholder="Enter word">
<button onclick="submitGuess()">Submit</button>

<p id="message"></p>

<script src="script.js"></script>
</body>
</html>

body {
    font-family: Arial, sans-serif;
    text-align: center;
    background: #f2f2f2;
}

#board {
    display: grid;
    grid-template-columns: repeat(5, 60px);
    gap: 10px;
    justify-content: center;
    margin: 20px;
}

.box {
    width: 60px;
    height: 60px;
    border: 2px solid black;
    font-size: 24px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
}

.correct {
    background: green;
    color: white;
}

.present {
    background: orange;
    color: white;
}

.absent {
    background: gray;
    color: white;
}

let secretWord = "APPLE";
let row = 0;

function submitGuess() {
    let guess = document.getElementById("guess").value.toUpperCase();

    if (guess.length !== 5) {
        document.getElementById("message").innerText = "Enter 5-letter word";
        return;
    }

    for (let i = 0; i < 5; i++) {
        let box = document.createElement("div");
        box.classList.add("box");
        box.innerText = guess[i];

        if (guess[i] === secretWord[i]) {
            box.classList.add("correct");
        } else if (secretWord.includes(guess[i])) {
            box.classList.add("present");
        } else {
            box.classList.add("absent");
        }

        document.getElementById("board").appendChild(box);
    }

    document.getElementById("guess").value = "";
}
