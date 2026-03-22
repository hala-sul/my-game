
const letters = "abcdefghijklmnopqrstuvwxyz";

//get array from letters
let lettersArray = Array.from(letters);

//select letters container
let lettersContainer = document.querySelector(".letters");

//Generate letters
lettersArray.forEach(letter => {
  let span = document.createElement("span");

  let theLetter = document.createTextNode(letter);

  span.appendChild(theLetter);
  span.className = 'letter-box';

  lettersContainer.appendChild(span);
});

//object of word + categories
const words = {
  programming_Languages: ["php","javascript","go","scala","r","mysql","python"], 
  fruit: ["cherry","Apples","grapes","apricots","watermelon"],
  color: ["red","black","orange","pink","green" ],
  countries: ["syria","yemen","egypt","germany","italy","russia","india"]
}

// random property 
let allkeys = Object.keys(words);
let randomPropertyNum = Math.floor(Math.random() * allkeys.length);
let randomPropertyName = allkeys[randomPropertyNum];
let randomPropValue = words[randomPropertyName];

let randomValueNum = Math.floor(Math.random() * randomPropValue.length);
let randomValueValue = randomPropValue[randomValueNum];

//set category info 
document.querySelector(".game-info .category span").innerHTML = randomPropertyName;

//select guess container
let lettersGuessContainer = document.querySelector(".letters-guess");

// convert chosen word 
let letterAndSpace = Array.from(randomValueValue.toLowerCase());

//create spans
letterAndSpace.forEach(letter => {

  let emptySpan = document.createElement("span");

  if (letter === ' ') {
    emptySpan.className = 'with-space';
  }

  lettersGuessContainer.appendChild(emptySpan);
});

//select guess spans
let guessSpan = document.querySelectorAll(".letters-guess span");

// wrong attempts
let wrongAttemps = 0;

//select draw element
let theDraw = document.querySelector(".hangman-draw");


let guessedLetters = new Set();

//handle click
document.addEventListener("click", (e) => {

  let theStatus = false;

  if (e.target.className === 'letter-box') {

    e.target.classList.add("clicked");

    let theClickedLetter = e.target.innerHTML.toLowerCase();

    letterAndSpace.forEach((wordLetter, wordIndex) => {

      if (theClickedLetter === wordLetter) {
        theStatus = true;

        
        guessedLetters.add(theClickedLetter);

        guessSpan.forEach((span, spanIndex) => {
          if (wordIndex === spanIndex) {
            span.innerHTML = theClickedLetter;
          }
        });
      }
    });

   
    if (!theStatus) {
      wrongAttemps++;

      theDraw.classList.add(`wrong-${wrongAttemps}`);

      document.getElementById("fail").play();

      if (wrongAttemps === 8) {
        endGame();
        lettersContainer.classList.add("finished");
      }

    } else {
      document.getElementById("success").play();
    }

  
    if (
      letterAndSpace
        .filter(letter => letter !== ' ')
        .every(letter => guessedLetters.has(letter))
    ) {
      winGame();
    }
  }
});


function endGame() {
  let div = document.createElement("div");

  div.innerHTML = `
    <h2>💀You lost </h2>
    <p>The Word Is:</p>
    <span>${randomValueValue}</span>
    <button onclick="location.reload()">🔄Try Again </button>
  `;

  div.className = 'popup lose';

  document.body.appendChild(div);
}


function winGame() {
  let div = document.createElement("div");

  div.innerHTML = `
    <h2>🎉You Win!!</h2>
    <p>The Word Is :</p>
    <span>${randomValueValue}</span>
    <button onclick="location.reload()">next -></button>
  `;

  div.className = 'popup win';

  document.body.appendChild(div);

  lettersContainer.classList.add("finished");

  document.getElementById("success").play();
}