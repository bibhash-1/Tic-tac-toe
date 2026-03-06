
let btns = document.querySelectorAll(".btn");
let resetBtn = document.querySelector("#reset");
let newgame = document.querySelector("#newbtn");
let msgContainer= document.querySelector(".msg-container");
let msg= document.querySelector("#msg");

let turn0=true;

const winningpat= [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6],
];

const resetGame = ()=>{
  turn0=true;
  enablebtns();
  msgContainer.classList.add("hide");
}

btns.forEach((btn)=>{
  btn.addEventListener("click",()=>{
    if(turn0){
      btn.innerText="O";
      turn0= false;
    } else {
      btn.innerText="X";
      turn0=true;
    }
   btn.disabled = true;
   
   checkWinner();
  }
  );
});

const disablebtns= () =>{
  for(let btn of btns){
    btn.disabled=true;
  }
};
  const enablebtns= () =>{
  for(let btn of btns){
    btn.disabled=false;
    btn.innerText="";
  }
  };
const showwinner = (winner)=>{
  msg.innerText=`Congratulations,Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disablebtns();
}


const checkWinner = () =>{
  for (pattern of winningpat) {
    let pos1val = btns[pattern[0]].innerText;
    let pos2val = btns[pattern[1]].innerText;
    let pos3val = btns[pattern[2]].innerText;
    
  if(pos1val!="" && pos2val!="" && pos3val!=""){
    if(pos1val===pos2val && pos2val===pos3val){
      showwinner(pos1val);
    }
  }
  }
};

newgame.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);


















/*
let btns = document.querySelectorAll(".btn");
let resetBtn = document.querySelector("#reset");
let newgame = document.querySelector("#newbtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true;

const winningpat = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6],
];

const resetGame = () => {
  turn0 = true;
  enablebtns();
  msgContainer.classList.add("hide");
};

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (turn0) {
      btn.innerText = "O";
      turn0 = false;
    } else {
      btn.innerText = "X";
      turn0 = true;
    }

    btn.disabled = true;   // ❌ was btn.disable

    checkWinner();
  });
});

const disablebtns = () => {
  for (let btn of btns) {
    btn.disabled = true;
  }
};

const enablebtns = () => {
  for (let btn of btns) {
    btn.disabled = false;
    btn.innerText = "";
  }
};

const showwinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disablebtns();
};

const checkWinner = () => {
  for (let pattern of winningpat) {
    let pos1val = btns[pattern[0]].innerText;
    let pos2val = btns[pattern[1]].innerText;
    let pos3val = btns[pattern[2]].innerText;

    if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        showwinner(pos1val);
      }
    }
  }
};

newgame.addEventListener("click", resetGame);   // ❌ "cl ick" fixed
resetBtn.addEventListener("click", resetGame);
*/






