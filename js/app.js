// 1) Define the required variables used to track the state of the game.

// 2) Store cached element references.

// 3) Upon loading, the game state should be initialized, and a function should 
//    be called to render this game state.

// 4) The state of the game should be rendered to the user.

// 5) Handle the game over logic. 

// 6) Handle each instance of a player clicking a button with the use of a 
//    `handleClick()` function.

// 7) Create reset functionality.

/*-------------------------------- Constants --------------------------------*/



/*-------------------------------- Variables --------------------------------*/
let state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0,
};

let timer;
let gameOver;

/*------------------------ Cached Element References ------------------------*/
const boredomStatEl = document.querySelector('#boredom-stat');
const hungerStatEl = document.querySelector('#hunger-stat');
const sleepStatEl = document.querySelector('#sleepiness-stat');

const playBtnEl = document.querySelector('#play');
const feedBtnEl = document.querySelector('#feed');
const sleepBtnEl = document.querySelector('#sleep');

const gameMessageEl = document.querySelector('#message');

const resetBtnEl = document.querySelector('#restart');



/*-------------------------------- Functions --------------------------------*/
const runGame = () => {
    updateStates();
    checkGameOver();
    render();

};


const updateStates = () => {
    state.boredom += Math.floor(Math.random()*4);
    state.hunger += Math.floor(Math.random()*4);
    state.sleepiness += Math.floor(Math.random()*4);
};

const checkGameOver = () => {
    if(state.boredom > 9 || state.hunger > 9 || state.sleepiness > 9){
        gameOver = true;
    };
};

const render = () => {
    boredomStatEl.textContent = state.boredom;
    sleepStatEl.textContent = state.sleepiness;
    hungerStatEl.textContent = state.hunger;

    if(gameOver) {
        resetBtnEl.classList.remove("hidden");
        gameMessageEl.classList.remove("hidden");
        clearInterval(timer);
    }
};

const playBtnClick = () => {
    state.boredom = 0;
    render();
};

const feedBtnClick = () => {
    state.hunger = 0;
    render();
};

const sleepBtnClick = () => {
    state.sleepiness = 0;
    render();
};

const init = () => {
    resetBtnEl.classList.add("hidden");
    gameMessageEl.classList.add("hidden");
    state.boredom = 0;
    state.hunger = 0;
    state.sleepiness = 0;
    gameOver = false;
    timer = setInterval(runGame, 2000);
};

init();

/*----------------------------- Event Listeners -----------------------------*/

playBtnEl.addEventListener('click', playBtnClick);
feedBtnEl.addEventListener('click', feedBtnClick);
sleepBtnEl.addEventListener('click', sleepBtnClick);

resetBtnEl.addEventListener('click', init);