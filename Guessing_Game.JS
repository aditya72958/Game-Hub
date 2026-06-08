let player = document.querySelector(".playerinput");
let submitplayer = document.querySelector(".submitplayer")
let guesslistplayer = document.querySelector(".guesslistplayer")
let updateplayer = document.querySelector(".updateplayer")
let updatecomp = document.querySelector(".updatecomp")
let totallist = document.querySelector("li")
let guesslistcomp = document.querySelector(".guesslistcomp")
let retry = document.querySelector(".retry")
let startmessages = document.querySelectorAll(".startmessage")
let computervalue = Math.floor(Math.random() * 100) + 1;
let yournum;
let playerlist;
let complist;
let selectyournum = false;
let sppedtype = true;
let inputyournum = document.querySelector(".inputyournum")
let submityournum = document.querySelector(".submityournum")
let computervalueshow = document.querySelector(".computervalue")
let begin = document.querySelector(".headbtn")
let homepages = document.querySelectorAll(".homepage")
let optionpage = document.querySelector(".optionpage")
let buttonchoices = document.querySelectorAll(".buttonchoice")
let afterchoices = document.querySelectorAll(".afterchoice")
let firstmove;
let personcomputerguess = document.querySelector(".personcomputerguess")
let homebackground=document.querySelector(".homebackground")
let buttonhome=document.querySelector(".buttonhome")
let space=document.querySelector(".space")
begin.addEventListener("click", function () {
  for (let homepageses of homepages) {
    homepageses.classList.add("displayoff")
  }
  optionpage.classList.remove("displayoff")
})
for (let buttonchoice of buttonchoices) {
  buttonchoice.addEventListener("click", function () {
    firstmove=buttonchoice.innerHTML;
    for (let afterchoice of afterchoices) {
      afterchoice.classList.add("displayoff")
    }
    optionpage.classList.add("displayoff")
    personcomputerguess.classList.remove("displayoff")
    homebackground.classList.add("displayoff")
  })

}
//homepage-----------------------------------------------------------------------------
function start() {
  submityournum.addEventListener("click", function () {
    yournum = inputyournum.valueAsNumber
    if (yournum < 1 || yournum > 100) {
      return;
    }
    let startpages = document.querySelectorAll(".startpage")
    for (let startpage of startpages) {
      startpage.classList.remove("displayoff")
    }
    let uservalue = document.querySelector(".uservalue")
    uservalue.innerHTML = `<h6>YOUR VALUE:${yournum}<h6>`
    computervalueshow.innerHTML = `<h6>COMPUTER VALUE:?<h6>`
    sppedtype = false;
    selectyournum = true;
    buttonhome.classList.add("displayoff")
    space.classList.add("displayoff")
    for (startmessage of startmessages) {
      startmessage.classList.add("displayoff")
    }
    if(firstmove==="COMPUTER"){
    setTimeout(computer, 500);
    }
  })
}
start()
playing()
function playing() {
  submitplayer.addEventListener("click", function () {
    if (!selectyournum) {
      return;
    }
    if (sppedtype) {
      return;
    }
    let lisbtnplayer = document.createElement("li")
    let playervalue = player.valueAsNumber;
    if (playervalue < 1 || playervalue > 100) {
      return;
    }
    guesslistplayer.prepend(lisbtnplayer);
    lisbtnplayer.classList.add("playerlist")
    playerlist = document.querySelectorAll(".playerlist")
    checkguess()
    function checkguess() {
      console.log(computervalue)
      if (playervalue > computervalue) {
        lisbtnplayer.innerHTML = `${playervalue}&#11015;`
        updateplayer.innerHTML = `Player choose ${playervalue}<br>Select Lower&#11015;`
        return
      }
      else if (playervalue < computervalue) {
        lisbtnplayer.innerHTML = `${playervalue}&#11014;`
        updateplayer.innerHTML = `Player choose ${playervalue}<br>Select Higher&#11014;`
        return
      }
      else if (playervalue === computervalue) {
        updateplayer.innerHTML = `&#127942; PLAYER WON THE MATCH &#127881;<BR>COMPUTER LOSE`
        lisbtnplayer.innerHTML = `Player Win&#127942;`
        computervalueshow.innerHTML = `<h6>COMPUTER VALUE:${playervalue}<h6>`
        updatecomp.innerHTML = ""
        buttonhome.classList.remove("displayoff")
        space.classList.remove("displayoff")
        retry.classList.remove("displayoff")
        return;
      }
    }
    sppedtype = true;
    if (!(playervalue === computervalue)) {
      setTimeout(computer, 700)
    }
  })
}
let randomguess = Math.floor(Math.random() * 100) + 1;
console.log(randomguess)
let max = 100;
let min = 1;
function computer() {
  let lisbtncomputer = document.createElement("li")
  guesslistcomp.prepend(lisbtncomputer);
  lisbtncomputer.classList.add("complist")
  complist = document.querySelectorAll(".complist")
  let inputcomp = document.querySelector(".inputcomp")
  inputcomp.innerHTML = `${randomguess}`
  if (yournum > randomguess) {
    lisbtncomputer.innerHTML = `${randomguess} &#11014;`
    updatecomp.innerHTML = `computer choose ${randomguess}<br>Needs Higher&#11014;`
    min = randomguess + 1;
  }
  else if (yournum < randomguess) {
    lisbtncomputer.innerHTML = `${randomguess} &#11015;`
    updatecomp.innerHTML = `computer choose ${randomguess}<br>Needs Lower&#11015;`
    max = randomguess - 1;
  }
  else if (yournum === randomguess) {
    lisbtncomputer.innerHTML = `Computer Win&#127942;`
    updatecomp.innerHTML = `&#127942; Computer Win &#127881;<br>You Lose &#128532;`
    computervalueshow.innerHTML = `<h6>COMPUTER VALUE:${computervalue}<h6>`
    updateplayer.innerHTML = ""
    buttonhome.classList.remove("displayoff")
    space.classList.remove("displayoff")
    retry.classList.remove("displayoff")
    return
  }
  randomguess = Math.floor(Math.random() * (max - min + 1)) + min;
  sppedtype = false;
  return;
}
function reset() {
  
  updatecomp.innerHTML = ""
  updateplayer.innerHTML = ""
  selectyournum = false;
  sppedtype = true;
  inputyournum.valueAsNumber=NaN
  let startpages = document.querySelectorAll(".startpage")
  for (let players of playerlist) {
    players.remove()
  }
  for (let computers of complist) {
    computers.remove()
  }
  for (let startpage of startpages) {
    startpage.classList.add("displayoff")
  }
  for (startmessage of startmessages) {
    startmessage.classList.remove("displayoff")
  }
  max = 100;
  min = 1;
  randomguess = Math.floor(Math.random() * (max - min + 1)) + min;
  computervalue = Math.floor(Math.random() * 100) + 1;
  retry.classList.add("displayoff")
}
retry.addEventListener("click", function () {
  reset()
})
buttonhome.addEventListener("click",function(){
  location.reload();
})
