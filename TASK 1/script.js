const CapacityCorner = 2;
const CapacityEdge = 3;
const CapacityRest = 4;
let currentPlayer = 1;
let currPosition = "";
// let redd = 0;
// let violett =0
// const player1Pts= document.getElementById("player1");
redPts =0;
violettPts =0;
// player1Pts=redPts;
// const player2Pts= document.getElementById("player2");
let totalMoves = 0;

function checkPts(){

    checkWinner();

    const POINTS1pts =
    document.getElementById("POINTS1");

    const POINTS2pts =
    document.getElementById("POINTS2");

    POINTS1pts.textContent =
    redPts;

    POINTS2pts.textContent =
    violettPts;
    
}


const boxes = document.querySelectorAll(".boxess");
function addOrb(box, color) {

    const orb =
        document.createElement("div");

    orb.classList.add("orb");

    if (color === "red") {
        orb.classList.add("redOrb");
    }
    else {
        orb.classList.add("violetOrb");
    }

    box.appendChild(orb);
}
function checkWinner() {

    let redd = 0;
    let violett = 0;

    boxes.forEach((box) => {

        if (box.style.backgroundColor === "red") {
            redd++;
            redPts=redd;

        }

        else if (
            box.style.backgroundColor === "violet"
        ) {
            violett++;
            violettPts=violett;
        }
    });

  if(totalMoves > 1){

    if(redd > 0 && violett === 0){
        alert("PLAYER 1 WINS!");
    }

    else if(violett > 0 && redd === 0){
        alert("PLAYER 2 WINS!");
    }
}
}
function checkWinnerTimesup() {

    let redd = 0;
    let violett = 0;

    boxes.forEach((box) => {

        if (box.style.backgroundColor === "red") {
            redd++;
        }

        else if (
            box.style.backgroundColor === "violet"
        ) {
            violett++;
        }
    });

    if (redd>violett) {

        alert("Times up and PLAYER 1 WINS!");
    }

    else if (violett >redd) {

        alert("Times up and PLAYER 2 WINS!");
    }
}
function CheckCapacity(event, index) {
    const color = event.style.backgroundColor;
    const row = Math.floor(index / 6);
    const col = index % 6;
    const currPosition =
        checkPosition(row, col);
    switch (Number(event.dataset.count)) {

        case 2:
            if (currPosition === "corner") {
                console.log("blast corner");
                event.innerHTML = "";
                event.dataset.count = 0;
                event.style.backgroundColor = "aqua";
                blastCorner(index, row, col, color);
                checkWinner()

            }


            break;

        case 3:
            if (currPosition === "edge") {
                console.log("blast edge");

                event.innerHTML = "";
                event.dataset.count = 0;
                event.style.backgroundColor = "aqua";
                blastEdge(index, row, col, color);
                checkWinner()
            }
            break;

        case 4:
            if (currPosition === "centre") {
                console.log("blast centre");

                event.innerHTML = "";
                event.dataset.count = 0;
                event.style.backgroundColor = "aqua";
                blastCentre(index, row, col, color);
            }
            checkWinner()
            break;

    }
}

function blastCentre(index, row, col, color) {

    boxes[index + 1].dataset.count =
        (Number(boxes[index + 1].dataset.count) || 0) + 1;
    boxes[index + 1].style.backgroundColor = color;
    addOrb(boxes[index + 1], color);
    CheckCapacity(boxes[index + 1], index + 1);

    boxes[index - 1].dataset.count =
        (Number(boxes[index - 1].dataset.count) || 0) + 1;
    boxes[index - 1].style.backgroundColor = color;
    addOrb(boxes[index - 1], color);
    CheckCapacity(boxes[index - 1], index - 1);

    boxes[index - 6].dataset.count =
        (Number(boxes[index - 6].dataset.count) || 0) + 1;
    boxes[index - 6].style.backgroundColor = color;
    addOrb(boxes[index - 6], color);
    CheckCapacity(boxes[index - 6], index - 6);

    boxes[index + 6].dataset.count =
        (Number(boxes[index + 6].dataset.count) || 0) + 1;
    boxes[index + 6].style.backgroundColor = color;
    addOrb(boxes[index + 6], color);
    CheckCapacity(boxes[index + 6], index + 6);
}


function blastEdge(index, row, col, color) {

    if (row === 0) {

        boxes[index + 1].dataset.count =
            (Number(boxes[index + 1].dataset.count) || 0) + 1;
        boxes[index + 1].style.backgroundColor = color;
        addOrb(boxes[index + 1], color);
        CheckCapacity(boxes[index + 1], index + 1);

        boxes[index - 1].dataset.count =
            (Number(boxes[index - 1].dataset.count) || 0) + 1;
        boxes[index - 1].style.backgroundColor = color;
        addOrb(boxes[index - 1], color);
        CheckCapacity(boxes[index - 1], index - 1);

        boxes[index + 6].dataset.count =
            (Number(boxes[index + 6].dataset.count) || 0) + 1;
        boxes[index + 6].style.backgroundColor = color;
        addOrb(boxes[index + 6], color);
        CheckCapacity(boxes[index + 6], index + 6);
    }

    else if (row === 11) {

        boxes[index + 1].dataset.count =
            (Number(boxes[index + 1].dataset.count) || 0) + 1;
        boxes[index + 1].style.backgroundColor = color;
        addOrb(boxes[index + 1], color);
        CheckCapacity(boxes[index + 1], index + 1);

        boxes[index - 1].dataset.count =
            (Number(boxes[index - 1].dataset.count) || 0) + 1;
        boxes[index - 1].style.backgroundColor = color;
        addOrb(boxes[index - 1], color);
        CheckCapacity(boxes[index - 1], index - 1);

        boxes[index - 6].dataset.count =
            (Number(boxes[index - 6].dataset.count) || 0) + 1;
        boxes[index - 6].style.backgroundColor = color;
        addOrb(boxes[index - 6], color);
        CheckCapacity(boxes[index - 6], index - 6);
    }

    else if (col === 0) {

        boxes[index + 1].dataset.count =
            (Number(boxes[index + 1].dataset.count) || 0) + 1;
        boxes[index + 1].style.backgroundColor = color;
        addOrb(boxes[index + 1], color);
        CheckCapacity(boxes[index + 1], index + 1);

        boxes[index - 6].dataset.count =
            (Number(boxes[index - 6].dataset.count) || 0) + 1;
        boxes[index - 6].style.backgroundColor = color;
        addOrb(boxes[index - 6], color);
        CheckCapacity(boxes[index - 6], index - 6);

        boxes[index + 6].dataset.count =
            (Number(boxes[index + 6].dataset.count) || 0) + 1;
        boxes[index + 6].style.backgroundColor = color;
        addOrb(boxes[index + 6], color);
        CheckCapacity(boxes[index + 6], index + 6);
    }

    else if (col === 5) {

        boxes[index - 1].dataset.count =
            (Number(boxes[index - 1].dataset.count) || 0) + 1;
        boxes[index - 1].style.backgroundColor = color;
        addOrb(boxes[index - 1], color);
        CheckCapacity(boxes[index - 1], index - 1);

        boxes[index - 6].dataset.count =
            (Number(boxes[index - 6].dataset.count) || 0) + 1;
        boxes[index - 6].style.backgroundColor = color;
        addOrb(boxes[index - 6], color);
        CheckCapacity(boxes[index - 6], index - 6);

        boxes[index + 6].dataset.count =
            (Number(boxes[index + 6].dataset.count) || 0) + 1;
        boxes[index + 6].style.backgroundColor = color;
        addOrb(boxes[index + 6], color);
        CheckCapacity(boxes[index + 6], index + 6);
    }
}


function blastCorner(index, row, col, color) {

    if (row === 0 && col === 0) {

        boxes[index + 1].dataset.count =
            (Number(boxes[index + 1].dataset.count) || 0) + 1;
        boxes[index + 1].style.backgroundColor = color;
        addOrb(boxes[index + 1], color);
        CheckCapacity(boxes[index + 1], index + 1);

        boxes[index + 6].dataset.count =
            (Number(boxes[index + 6].dataset.count) || 0) + 1;
        boxes[index + 6].style.backgroundColor = color;
        addOrb(boxes[index + 6], color);
        CheckCapacity(boxes[index + 6], index + 6);
    }

    else if (row === 0 && col === 5) {

        boxes[index - 1].dataset.count =
            (Number(boxes[index - 1].dataset.count) || 0) + 1;
        boxes[index - 1].style.backgroundColor = color;
        addOrb(boxes[index - 1], color);
        CheckCapacity(boxes[index - 1], index - 1);

        boxes[index + 6].dataset.count =
            (Number(boxes[index + 6].dataset.count) || 0) + 1;
        boxes[index + 6].style.backgroundColor = color;
        addOrb(boxes[index + 6], color);
        CheckCapacity(boxes[index + 6], index + 6);
    }

    else if (row === 11 && col === 0) {

        boxes[index + 1].dataset.count =
            (Number(boxes[index + 1].dataset.count) || 0) + 1;
        boxes[index + 1].style.backgroundColor = color;
        addOrb(boxes[index + 1], color);
        CheckCapacity(boxes[index + 1], index + 1);

        boxes[index - 6].dataset.count =
            (Number(boxes[index - 6].dataset.count) || 0) + 1;
        boxes[index - 6].style.backgroundColor = color;
        addOrb(boxes[index - 6], color);
        CheckCapacity(boxes[index - 6], index - 6);
    }

    else if (row === 11 && col === 5) {

        boxes[index - 1].dataset.count =
            (Number(boxes[index - 1].dataset.count) || 0) + 1;
        boxes[index - 1].style.backgroundColor = color;
        addOrb(boxes[index - 1], color);
        CheckCapacity(boxes[index - 1], index - 1);

        boxes[index - 6].dataset.count =
            (Number(boxes[index - 6].dataset.count) || 0) + 1;
        boxes[index - 6].style.backgroundColor = color;
        addOrb(boxes[index - 6], color);
        CheckCapacity(boxes[index - 6], index - 6);
    }
}
function checkPosition(row, col) {

    if (
        (row === 0 || row === 11) &&
        (col === 0 || col === 5)
    ) {
        return "corner";
    }

    else if (
        row === 0 ||
        row === 11 ||
        col === 0 ||
        col === 5
    ) {
        return "edge";
    }

    else {
        return "centre";
    }
}
boxes.forEach((event, index) => {

    event.addEventListener("click", function () {

        if (currentPlayer === 1) {
                
            if (event.style.backgroundColor != "violet") {
                console.log("player 1 clicked");
                // setInterval();


                const oldColor =
                    event.style.backgroundColor;

                event.style.backgroundColor = "red";

                if (oldColor !== "red") {
                    event.innerHTML = "";
                }

                event.dataset.count =
                    (Number(event.dataset.count) || 0) + 1;

                addOrb(event, "red");
                totalMoves++;

                checkPts();


                const row = Math.floor(index / 6);
                const col = index % 6;

                currPosition = checkPosition(row, col);

                switch (Number(event.dataset.count)) {

                    case 2:
                        if (currPosition === "corner") {
                            console.log("blast corner");
                            blastCorner(index, row, col, currentPlayer === 1 ? "red" : "violet")
                            event.innerHTML = "";
                            event.dataset.count = 0;
                            event.style.backgroundColor = "aqua";
                        }


                        break;

                    case 3:
                        if (currPosition === "edge") {
                            console.log("blast edge");

                            event.innerHTML = "";
                            event.dataset.count = 0;
                            event.style.backgroundColor = "aqua";
                            blastEdge(index, row, col, currentPlayer === 1 ? "red" : "violet")
                        }
                        break;

                    case 4:
                        if (currPosition === "centre") {
                            console.log("blast centre");
                            blastCentre(index, row, col, currentPlayer === 1 ? "red" : "violet")

                            event.innerHTML = "";
                            event.dataset.count = 0;
                            event.style.backgroundColor = "aqua";
                        }
                        break;

                }

                currentPlayer = 2;
                updateCurrentPlayer();
            }
        }

        else {

            if (event.style.backgroundColor != "red") {
                
                const oldColor =
                    event.style.backgroundColor;

                event.style.backgroundColor = "violet";

                if (oldColor !== "violet") {
                    event.innerHTML = "";
                }

                event.dataset.count =
                    (Number(event.dataset.count) || 0) + 1;

                addOrb(event, "violet");
                const row = Math.floor(index / 6);
                const col = index % 6;
                // setInterval();

                checkPts()
                totalMoves++;;
                currPosition = checkPosition(row, col);

                switch (Number(event.dataset.count)) {

                    case 2:
                        if (currPosition === "corner") {
                            console.log("blast corner");
                            blastCorner(index, row, col, currentPlayer === 1 ? "red" : "violet");
                            event.innerHTML = "";
                            event.dataset.count = 0;
                            event.style.backgroundColor = "aqua";
                        }
                        break;

                    case 3:
                        if (currPosition === "edge") {
                            console.log("blast edge");
                            blastEdge(index, row, col, currentPlayer === 1 ? "red" : "violet");
                            event.innerHTML = "";
                            event.dataset.count = 0;
                            event.style.backgroundColor = "aqua";
                        }
                        break;

                    case 4:
                        if (currPosition === "centre") {
                            event.innerHTML = "";
                            event.dataset.count = 0;
                            blastCentre(index, row, col, currentPlayer === 1 ? "red" : "violet")

                            event.innerHTML = "";
                            event.dataset.count = 0;
                            event.style.backgroundColor = "aqua";
                        }
                        break;
                }

                currentPlayer = 1;
                updateCurrentPlayer();
            }
        }

    });

});


// timers and shi 
const totalTimer =document.getElementById("totalTimer");

const roundTimer = document.getElementById("roundTimer");

const player= document.getElementById("currentPlayerText")
// player.textContent += currentPlayer;
player.textContent +=
        "Player 1 🔴";
let totalTime = 300;

setInterval(function(){

    totalTime--;

    totalTimer.textContent =totalTime;
    if(totalTime===0)
    {

    }

},1000);


let roundTime = 15;

setInterval(function(){
    
    roundTime--;
    roundTimer.textContent = roundTime;

    if(roundTime === 0){

        if(currentPlayer === 1){
            currentPlayer = 2;
            updateCurrentPlayer();
        }
        else{
            currentPlayer = 1;
            updateCurrentPlayer();
        }

        updateCurrentPlayer();
        

        roundTime = 15;
    }

},1000);



function updateCurrentPlayer(){

    if(currentPlayer === 1){

        player.textContent =
        "Player 1 🔴";
        
        
    }

    else{

        player.textContent =
        "Player 2 🟣";
        roundTime=15;
        // setInterval();
        
    }
    roundTime=15;
}