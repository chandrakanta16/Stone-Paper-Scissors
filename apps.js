let uscount = 0;
let comcount = 0;
const choice = document.querySelectorAll(".option");
const msgContainer=document.querySelector(".msgCont");
let yourScore=document.querySelector(".yourScore")
let compScore=document.querySelector(".compScore")



choice.forEach((box) => {
    box.addEventListener("click", () => {
        const userchs = box.getAttribute("id");
        
        gencomchs();
        gameply(userchs);

    })
})

// GAME CHOICE SECTION 
const gencomchs = () => {
    const options = ["rock", "paper", "sissors"];
    const arindex = Math.floor(Math.random() * 3);
    return options[arindex];
}

// GAME PLAY SECTION 

let gameply = (usroption) => {
    const computerchoice = gencomchs();
    // console.log("user choice ", usroption);
    // console.log("computer choice ", computerchoice);


    if (usroption === computerchoice) {
        drawGame();
    }
    else {
        let userwin = true;
        if (usroption === "rock") {
            //comp have = paper , sissors
            if (computerchoice === "paper") {
                userwin = false;
            }
            else {
                userwin = true;
            }
        }
        else if (usroption === "paper") {
            //comp have = rock , sissors
            if (computerchoice === "sissors") {
                userwin = false;
            }
            else {
                userwin = true;
            }
        }
        else {
            // user only sissors
            // computer have paper and rock
            if (computerchoice === "rock") {
                userwin = false;
            }
            else {
                userwin = true;
            }

        }
        showWinner(userwin);
    }

}

 // Game draw section  
 
const drawGame = () => {
    console.log("the Game was Draw ");
     msgContainer.innerText=" Draw Game";
     msgContainer.style.backgroundColor="black";
}

// show winner section 

const showWinner = (winneruser) => {
    if (winneruser) {
        console.log("you win");
        msgContainer.innerText="You Win";
        msgContainer.style.backgroundColor="green";
        uscount++;
        yourScore.innerText=uscount;
    }
    else {
        console.log("computer win");
        msgContainer.innerText="You Lose";
        msgContainer.style.backgroundColor="red";
        comcount++;
        compScore.innerText=comcount;


    }
}








