let boxes = document.querySelectorAll(".b");
let resetbtn = document.querySelector(".resetbtn");
let newbtn = document.querySelector(".newbtn");
let msg = document.querySelector(".msg");
let turnX = true;
const winPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnX === true) {
      box.innerText = "X";
      turnX = false;
    } else if (turnX === false) {
      box.innerText = "O";
      turnX = true;
    }
    box.disabled = true;

    checkWinner();

    chechDraw();
  });
});

const checkWinner = () => {
  for (let pattern of winPattern) {
      let pos1 = boxes[pattern[0]].innerText;
      let pos2 = boxes[pattern[1]].innerText;
      let pos3 = boxes[pattern[2]].innerText;

    if(pos1!=""||pos2!=""||pos3!="")  {
        if(pos1==pos2&&pos2==pos3){showWinner(pos1);}
    }};
};

const showWinner=(winner)=>{
      msg.innerText=`Congrats! The Winner is '${winner}'`;
      msg.classList.remove("hide2");
      newbtn.classList.remove("hide1");
      resetbtn.classList.add("hide1");
      disable();
}

const disable = ()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enable = ()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const resetgame = ()=>{
    turnX=true;
    enable();
}
const newgame = ()=>{
    turnX=true;
    enable();
    msg.classList.add("hide2");
    newbtn.classList.add("hide1");
    resetbtn.classList.remove("hide1");
}

resetbtn.addEventListener("click",resetgame);
newbtn.addEventListener("click",newgame);

