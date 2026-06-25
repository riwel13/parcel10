import '@pnotify/core/dist/PNotify.css';
import '@pnotify/core/dist/BrightTheme.css';
import { alert, success } from '@pnotify/core';


let counter = 0
const timer1 = setInterval(sentMessage, 1000)

function sentMessage () {

    if (counter >= 5) {
        clearInterval(timer1) 
        return
    }

    counter += 1

    alert({
        text: counter,
        type: 'info'
    });

}


//

const colorBlockEl = document.querySelector(".color-block")

let counter2 = 0

const timer2 = setInterval(colorAnimation, 2000)

function randomRGB() {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    return `rgb(${r}, ${g}, ${b})`
}

function colorAnimation () {

    if (counter2 >= 5) {
        clearInterval(timer2) 
        return
    }

    colorBlockEl.style.backgroundColor = randomRGB()
    counter2 += 1
}


//

const colorGameEl = document.querySelector(".color-game")
const colorTextEl = document.querySelector("h2")
const clickCounterEl = document.querySelector(".click-counter")
const winsCounterEl = document.querySelector(".wins-counter")

const timer3 = setInterval(colorGame, 3000)
let counter3 = 0
let correct = 0
let needColor = ""

const colorArray = ["red", "blue", "green"]

function colorGame () {

    const index = (Math.floor(Math.random() * 3) + 1) - 1
    needColor = colorArray[index]
    colorTextEl.textContent = `click ${needColor}`
}

colorGameEl.addEventListener("click", (e) => {

    if (e.target.classList.contains(needColor)) {
        correct += 1 
    }

    counter3 += 1

    clickCounterEl.textContent = `clicks: ${counter3}`
    winsCounterEl.textContent = `wins: ${correct}`

})

//

const setTimeEl = document.querySelector(".set-time")
const messageAfterEl = document.querySelector("h3")
let timer4


setTimeEl.addEventListener("change", (e) => {
    clearTimeout(timer4)
    let time = e.target.value
    messageAfterEl.textContent = time

    let timeOut = time * 1000

    timer4 = setTimeout(() => {
        success({
        text: "your message"
    })
    }, timeOut)
})


