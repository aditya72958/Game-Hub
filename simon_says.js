let gameseq=[];
let userseq=[];

let btns=["yellow","red","purple","green"];

let started=false;
let level=0;
let h2=document.querySelector("h2");
let start=document.querySelector(".start")
let homepage=document.querySelector(".homepage")
let simongame=document.querySelector(".simongame")
let home=document.querySelector(".HOME")
document.addEventListener("keypress",function(){
    homepage.classList.add("displayoff")
    simongame.classList.remove("displayoff")
    simongame.style.backgroundColor="#1e1e2f";
    if(started==false){
        console.log("game is started");
        started=true;
        setTimeout(levelup,1000)
    }
});
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;
    let randIdx= Math.floor(Math.random()*4);
    let randcolor=btns[randIdx];    //random btn choose
    let randbtn=document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor);
    console.log(gameseq);
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameflash(randbtn);
}
function checkans(idx){
    console.log("curr level :",level);
    if(userseq[idx]===gameseq[idx]){
        console.log("same value");
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
        }
    }else{
        h2.innerHTML=`Game Over! Your score was <b>${level-1}</b> <br> Press any key to start.`;
        simongame.style.backgroundColor="red";
        highest_score();
        reset();
    }
}
function btnPress(){
    console.log(this);
    let btn=this;
    userflash(btn);
    let usercolor=btn.getAttribute("id");
    console.log(usercolor);
    userseq.push(usercolor);
    console.log(userseq);
    checkans(userseq.length-1);
}
let allbtns=document.querySelectorAll(".btn")
for (btn of allbtns){
    btn.addEventListener("click",btnPress);//btnpress is a function
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}
let h4=document.querySelector("h4")
let high_score=0;
function highest_score(){
    if(high_score<=level-1){
    h4.innerHTML=`Highest Score:${level-1}`;
    high_score=level;
}
}
home.addEventListener("click",function(){
    setTimeout(function(){
        location.reload();
    },150)
})