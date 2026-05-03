let box = document.querySelector("#box");
let cells = document.querySelectorAll(".cell");
let turn1 = true;
let banner = document.querySelector("#banner");
let newgame = document.querySelector("#newgame");
let pro = document.querySelector("#prompt");
let reset = document.querySelector("#reset")

const winPattern = [
    [0,1,2] , [3,4,5] , [6,7,8],
    [0,3,6] , [1,4,7] , [2,5,8],
    [0,4,8] , [2,4,6]
]

cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        if (turn1 && cell.innerText == "") {
            cell.innerText = "X";
            turn1 = false;
            colorChange(cell);
        }
        else if(cell.innerText !== "X"){
            cell.innerText = "O";
            turn1 = true;
            colorChange(cell);
        }
        checkWin(cell);
    })
})

const checkWin = () => {
    for(win of winPattern) {
        let pos1 = cells[win[0]].innerText;
        let pos2 = cells[win[1]].innerText;
        let pos3 = cells[win[2]].innerText;

        if(pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if(pos1 == pos2 && pos2 == pos3) {
                banner.style.display = "block";
                banner.innerText = `Player ${pos1} Wins`;
                newgame.style.display = "block";
                pro.style.display = "flex";
                box.style.display = "none";
                reset.style.display = "none";
                return true;
            }
        }
    }
    return false;
}

let count = 1;
cells.forEach((cell)=>{

    cell.addEventListener("click", ()=>{
        if(cell.innerText !== "") return;

        count++;
        let isWin = checkWin();
           
        if(count == 9 && !isWin) {
            banner.style.display = "block";
            banner.innerText = `DRAW`;
        }
    });
});

    reset.addEventListener("click", () => {
        cells.forEach((cell) => {
            cell.innerText = "";
        })
})

newgame.addEventListener("click", ()=>{
    cells.forEach((cell) => {
        cell.innerText = "";
    })
    banner.style.display = "none";
    newgame.style.display = "none";
    pro.style.display = "none";
    box.style.display = "grid";
    reset.style.display = "block";
    turn1 = true;
})

const colorChange = (c) => {
    if (c.innerText == "X") {
        c.style.color = "red";
    } else if(c.innerText == "O"){
        c.style.color = "green"
    }
}