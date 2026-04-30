let count = 0;
let firstClick = null;
let secondClick = null;
let lockBoard = false;

let cards = document.querySelectorAll(".cards");
let moves = document.querySelector("#moves");

// 🎯 Random values (pairs)
let arr = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
arr.sort(() => Math.random() - 0.5);

// 🎯 Assign values + add click
cards.forEach((card, index) => {
card.dataset.id = arr[index];
card.style.backgroundImage = "url(download.jpg)"; // default back

card.addEventListener("click", innerLogic);

});

// 🎯 Click Logic
function innerLogic(e) {
let card = e.target;

if (lockBoard) return;  
if (card === firstClick) return;  

// ✅ increase count on every click  
count++;  
moves.innerText = count;  

// show image  
let id = card.dataset.id;  
card.style.backgroundImage = `url(${id}.jpg)`;  
card.style.backgroundSize = "cover";  

if (!firstClick) {  
    firstClick = card;  
} else {  
    secondClick = card;  
    checkMatch();  
}

}

// 🎯 Match check
function checkMatch() {
if (firstClick.dataset.id === secondClick.dataset.id) {
// match
resetTurn();
} else {
lockBoard = true;

setTimeout(() => {  
        firstClick.style.backgroundImage = "url(download.jpg)";  
        secondClick.style.backgroundImage = "url(download.jpg)";  
        resetTurn();  
    }, 800);  
}

}

// 🎯 Reset turn
function resetTurn() {
firstClick = null;
secondClick = null;
lockBoard = false;
}


