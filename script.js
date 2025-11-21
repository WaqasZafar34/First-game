let rn = 0;
let score = 0;
const makebubble = () => {
    let bbl = document.querySelector(".pbtm")

    let clutter = "";

    for (let i = 1; i <= 50; i++) {
        let rn = Math.floor(Math.random() * 10)
        clutter += `<div class="bubble">${rn}</div>`
    }
    bbl.innerHTML = clutter;
}
const timerfunction = () => {
    let Timer = document.querySelector(".timer")
    let timer = 60;
    let timerint = setInterval(() => {
        if (timer > 0) {
            timer--
            Timer.innerHTML = timer;
        } else {
            clearInterval(timerint)
            document.querySelector(".pbtm").innerHTML = "<h1>Game Over</h1>";
        }
    }, 1000);
}
const getnewhit = () => {
    rn = Math.floor(Math.random() * 10);
    document.querySelector(".newhit").textContent = rn;
}
const getscore = () => {
    score += 10;
    document.querySelector(".score").innerHTML = score;
}

document.querySelector(".pbtm")
    .addEventListener('click', (evt) => {
        let bubbletarget = Number(evt.target.textContent)
        if (bubbletarget === rn) {
            getscore()
            makebubble()
            getnewhit()
        }
    })
timerfunction()
makebubble()
getnewhit()


