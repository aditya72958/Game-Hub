let squares = document.querySelectorAll(".square")
let box1 = document.querySelector(".box1")
let box2 = document.querySelector(".box2")
let box3 = document.querySelector(".box3")
let box4 = document.querySelector(".box4")
let box5 = document.querySelector(".box5")
let box6 = document.querySelector(".box6")
let box7 = document.querySelector(".box7")
let box8 = document.querySelector(".box8")
let box9 = document.querySelector(".box9")
let btn = document.querySelector(".btn1")
Game();
touchbtn()
let GAMEOVER = false;
let GAMESTART = true;
let choosebtn = false;
let startbtn = document.querySelector(".start")
let arrows = document.querySelectorAll(".arrow")
let iconbtns = document.querySelectorAll(".iconbtn")
let iconheadbtns = document.querySelectorAll(".iconheadbtn")
let headinstruction = document.querySelector(".headinstruction")
let home = document.querySelector(".Home")
home.addEventListener("click", function () {
    location.reload();
})
startbtn.addEventListener("click", function () {
    GAMESTART = false;
    for (let iconheadbtn of iconheadbtns) {
        iconheadbtn.classList.remove("btndisplay");
    }
    startbtn.classList.add("btndisplay")
    headinstruction.classList.add("btndisplay")
    home.classList.remove("btndisplay")
    for (let arrow of arrows) {
        arrow.classList.add("startfall")
    }
    return;
})
let value = ""
let comp = ""
for (let iconbtn of iconbtns) {
    iconbtn.addEventListener("click", function () {
        choosebtn = true;
        for (let iconheadbtn of iconheadbtns) {
            iconheadbtn.classList.add("btndisplay");
        }
        if (iconbtn.innerText === "X") {
            value = "x"
            comp = "o"
            return;
        }
        if (iconbtn.innerText === "O") {
            value = "o"
            comp = "x"
            if (!GAMESTART) {
                setTimeout(computer, 500);
            }
            return;
        }
    })
}
function Game() {
    for (let square of squares) {
        square.addEventListener("click", function () {
            if (GAMESTART) {
                return;
            }
            if (GAMEOVER) {
                return;
            }
            if (!choosebtn) {
                return;
            }
            let user = square.querySelector(".choose")
            if (user.innerText === "") {
                user.innerText = value;
                if (value === "x") {
                    user.classList.add("greencross")
                }
                if (value === "o") {
                    user.classList.add("redcircle")
                }
                if (checkWinner(value)) {
                    let footerhead = document.querySelector(".footerhead")
                    footerhead.innerHTML = "&#127942; You Win the Match! &#127881;"
                    footerhead.classList.remove("lose", "draw")
                    footerhead.classList.add("win")
                    GAMEOVER = true;
                    restart()
                    return
                }
                if (draw()) {
                    let footerhead = document.querySelector(".footerhead")
                    footerhead.innerHTML = "<b>&#129309; It's a Draw!</b>"
                    footerhead.classList.remove("lose", "win")
                    footerhead.classList.add("draw")
                    GAMEOVER = true;
                    restart()
                    return;
                }
                setTimeout(computer, 500);
            }
        })
    }
}
function checkWinner(player) {
    return (
        (box1.innerText === player && box2.innerText === player && box3.innerText === player) ||
        (box4.innerText === player && box5.innerText === player && box6.innerText === player) ||
        (box7.innerText === player && box8.innerText === player && box9.innerText === player) ||

        (box1.innerText === player && box4.innerText === player && box7.innerText === player) ||
        (box2.innerText === player && box5.innerText === player && box8.innerText === player) ||
        (box3.innerText === player && box6.innerText === player && box9.innerText === player) ||

        (box1.innerText === player && box5.innerText === player && box9.innerText === player) ||
        (box3.innerText === player && box5.innerText === player && box7.innerText === player)
    );
}
function draw() {
    let boxes = document.querySelectorAll(".choose")
    for (let box of boxes) {
        if (box.innerText === "") {
            return false;
        }
    }
    return ((!(checkWinner("x"))) && (!(checkWinner("o"))))
}
function computer() {
    let boxes = document.querySelectorAll(".choose");
    let emptyExists = false;
    for (let box of boxes) {
        if (box.innerText === "") {
            emptyExists = true;
            break;
        }
    }

    if (emptyExists === false) return;
    let random_choose = Math.floor(Math.random() * 9) + 1;
    let box = document.querySelector(`.box${random_choose}`)
    if (box.innerText === "") {
        box.innerText = comp;
        if (comp === "x") {
            box.classList.add("greencross")
        }
        if (comp === "o") {
            box.classList.add("redcircle")
        }
        if ((checkWinner(comp))) {
            let footerhead = document.querySelector(".footerhead")
            footerhead.innerHTML = "<b>&#128532; You Lose!</b>"
            footerhead.classList.remove("win", "draw")
            footerhead.classList.add("lose")
            GAMEOVER = true;
            restart();
            return;
        }
        if (draw()) {
            let footerhead = document.querySelector(".footerhead")
            footerhead.innerHTML = "<b>&#129309; It's a Draw!</b>"
            footerhead.classList.remove("lose", "win")
            footerhead.classList.add("draw")
            GAMEOVER = true;
            restart();
            return;
        }
    }
    else {
        computer();
    }
}
restart()
function restart() {
    if (!GAMEOVER) {
        btn.classList.add("btndisplay")
    }
    if (GAMEOVER) {
        btn.classList.remove("btndisplay")
    }
}
function touchbtn() {
    btn.addEventListener("click", function () {
        let boxes = document.querySelectorAll(".choose");
        for (let box of boxes) {
            box.innerText = "";
            box.classList.remove("greencross")
            box.classList.remove("redcircle")
        }
        let footerhead = document.querySelector(".footerhead")
        footerhead.innerText = ""
        GAMEOVER = false;
        restart();
        if (value === "o") {
            setTimeout(computer, 500);
        }
    })
}