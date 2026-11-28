// Addng elements to javascript
let boxes = document.querySelectorAll(".box");
let newGame = document.querySelector("#newGame");
let winnerName = document.querySelector("#winner");
// TRACK TURNS OF THE PLAYERS
let turnO = true;

const winPatterns = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],
  ];
  
  boxes.forEach((box) => {
    box.addEventListener("click", () => {
      if(turnO) {
        box.innerText = "O";
        turnO = false;
      } else {
        box.innerText ="X";
        turnO = true;
      }
      box.disabled = true;
      
      checkWinner ();
    });
  });
  
  const checkWinner = () => {
    for ( let pattern of winPatterns) {
      
      let b1 = boxes[pattern[0]].innerText;
      let b2 = boxes[pattern[1]].innerText;
      let b3 = boxes[pattern[2]].innerText;
      
      if (b1 != "" && b2 != "" && b3 != "" ) {
        if(b1 === b2 && b2 === b3) {
          showWinner(b1);
          blast();
        }
      }
    }
  };
  const disableBoxes = () => {
    for( let box of boxes) {
      box.disabled = true;
    }
  };
  
  const enableBoxes = () => {
    for( let box of boxes) {
      box.disabled = false;
      box.innerText = "";
    }
  };
  
  const showWinner = (winner) => {
    winnerName.innerText = `Congratulations ! The winner is ${winner}`;
    disableBoxes();
  };
  
  const reset = () => {
    turnO = true;
    enableBoxes();
    winnerName.innerText = "";
  };
  
  newGame.addEventListener("click", reset);
  
  function blast(){
 confetti({particleCount:150,spread:80,origin:{y:0.6},colors:['#D97706','#7a1e1e','#FFD700']});
 setTimeout(()=>confetti({particleCount:100,spread:120}),300);
}
window.onload=blast;
