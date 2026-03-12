let board=[1,2,3,4,5,6,7,8,0];

let moves=0;
let time=0;
let timer=null;
let started=false;

const boardDiv=document.getElementById("board");
const moveSpan=document.getElementById("moves");
const timeSpan=document.getElementById("time");
const message=document.getElementById("message");

function drawBoard(){

boardDiv.innerHTML="";

board.forEach((value,index)=>{

const tile=document.createElement("div");

tile.className=value===0?"tile empty":"tile";

tile.textContent=value===0?"":value;

tile.onclick=()=>moveTile(index);

boardDiv.appendChild(tile);

});

}

function startTimer(){

if(!started){

started=true;

timer=setInterval(()=>{
time++;
timeSpan.textContent=time;
},1000);

}

}

function moveTile(index){

const empty=board.indexOf(0);

const valid=[empty-1,empty+1,empty-3,empty+3];

if(valid.includes(index)){

startTimer();

[board[index],board[empty]]=[board[empty],board[index]];

moves++;

moveSpan.textContent=moves;

drawBoard();

checkWin();

}

}

function isSolvable(arr){

let inversions=0;

for(let i=0;i<8;i++){
for(let j=i+1;j<9;j++){

if(arr[i] && arr[j] && arr[i] > arr[j]){
inversions++;
}

}
}

return inversions % 2 === 0;
}

function shuffle(){

do{
board=[1,2,3,4,5,6,7,8,0]
.sort(()=>Math.random()-0.5);
}
while(!isSolvable(board));

moves=0;
time=0;
started=false;

clearInterval(timer);

moveSpan.textContent=0;
timeSpan.textContent=0;
message.textContent="";

drawBoard();
}

function checkWin(){

const goal="1,2,3,4,5,6,7,8,0";

if(board.toString()===goal){

clearInterval(timer);

message.textContent=
`🎉 Solved in ${moves} moves and ${time} seconds`;

}

}

function getNeighbors(state){

const neighbors=[];
const zero=state.indexOf(0);

const row=Math.floor(zero/3);
const col=zero%3;

const moves=[
[row,col-1],
[row,col+1],
[row-1,col],
[row+1,col]
];

for(let [r,c] of moves){

if(r>=0 && r<3 && c>=0 && c<3){

let newIndex=r*3+c;

let newState=[...state];

[newState[zero],newState[newIndex]]=
[newState[newIndex],newState[zero]];

neighbors.push(newState);

}

}

return neighbors;
}

function heuristic(state){

let distance=0;

for(let i=0;i<9;i++){

let value=state[i];

if(value!==0){

let goalX=Math.floor((value-1)/3);
let goalY=(value-1)%3;

let x=Math.floor(i/3);
let y=i%3;

distance+=Math.abs(x-goalX)+Math.abs(y-goalY);

}

}

return distance;

}

function autoSolve(){

const goal = "1,2,3,4,5,6,7,8,0";

if(board.toString() === goal){
message.textContent = "Puzzle already solved!";
return;
}

let start = [...board];

let open = [];
let visited = new Set();

open.push({
state:start,
g:0,
h:heuristic(start),
path:[start]
});

while(open.length){

open.sort((a,b)=>(a.g+a.h)-(b.g+b.h));

let current = open.shift();
let key = current.state.toString();

if(visited.has(key)) continue;

visited.add(key);

if(key === goal){

animateSolution(current.path);
return;

}

let neighbors = getNeighbors(current.state);

for(let next of neighbors){

let nextKey = next.toString();

if(!visited.has(nextKey)){

open.push({
state:next,
g:current.g + 1,
h:heuristic(next),
path:[...current.path, next]
});

}

}

}

message.textContent = "No solution found";
}

function animateSolution(path){

if(!path || path.length <= 1){
checkWin();
return;
}

startTimer();

let i = 1;

let interval = setInterval(()=>{

board = path[i];

moves++;
moveSpan.textContent = moves;

drawBoard();

i++;

if(i >= path.length){

clearInterval(interval);
checkWin();

}

},400);

}

drawBoard();