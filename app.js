let gameSeq = [];       //  --1--
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];     //--4--
let started = false;   // abhi game start nahi hua
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){          // --2--
  if(started == false){     // abhi game start nahi hua
    console.log("game is started");  // hum game ko start kardenge
    started = true;    // game start hogaya ek bar hi start ho sakta hain

    levelUp();
  }
});

function gameFlash(btn){          //--5--
btn.classList.add("flash");
setTimeout(function(){
  btn.classList.remove("flash");
}, 250);
}

function userFlash(btn){
btn.classList.add("userflash");
setTimeout(function(){
  btn.classList.remove("userflash");
}, 250);
}

function levelUp(){    //--3--
  userSeq = [];
  level++;
  h2.innerText = `level ${level}`;

let randIdx = Math.floor(Math.random() * 4);   
let randColor = btns[randIdx];
let randBtn = document.querySelector(`.${randColor}`);
gameSeq.push(randColor);
console.log(gameSeq);
gameFlash(randBtn);
}

function checkAns(idx){       //--8-- 

  if(userSeq[idx] === gameSeq[idx]){

   if (userSeq.length == gameSeq.length){
      setTimeout(levelUp, 1000);
 }
  }else{
    h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function(){
    document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
  }
}

function btnPress(){           //--6--
  let btn = this;        // this = jis button pe click hua
  userFlash(btn);        // user flash effect


userColor = btn.getAttribute("id");    // id attribute se color string milta (like "red")

userSeq.push(userColor);    // user sequence me add karo

checkAns(userSeq.length-1);  //// check karo last diya hua answer sahi hai ya nahi


}

let allBtns = document.querySelectorAll(".btn");       //--7--
for(btn of allBtns){
  btn.addEventListener("click", btnPress);
}

function reset(){     //--9--
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}



