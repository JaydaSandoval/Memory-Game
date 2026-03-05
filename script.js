//Memory Match Game - Emotions
const emojiFaces = [
    ['😃','🤯','😤'],
    ['🤯','😔','😎'],
    ['😤','😎','😃'],
];

//Global Variables
let firstCell=null;//Stores the first clicked td element
let firstRow = -1;
let firstCol = -1;
let matches = 0;
let attempts = 0;

function playGame(){
    let html='<table>';
    for(let i = 0; i<emojiFaces.length; i++){
    html+=`<tr>`;
    for(let j = 0; j < emojiFaces[i].length; j++) {
        html+=`<td onclick="cellClicked(this,${i},${j})">?</td>`;
    };
    html+=`</tr>`;
};
    html +=`</table>`;
    document.getElementById("grid").innerHTML = html;
    //Reset Counts and state
    firstCell=null;
    firstRow=-1;
    firstCol=-1;
    matches=0;
    attempts=0;
    displayStats();
    document.getElementById("message").innerHTML = "";
};

function cellClicked(cell, row, col){
     
    if(cell.innerHTML !=="?"){
        return;
    }
  
    cell.innerHTML = emojiFaces[row][col];
    if(firstRow ===-1){
        firstCell = cell;
        firstRow = row;
        firstCol = col;
        document.getElementById("message").innerHTML="";
    } else {
        attempts++;
    if(emojiFaces[firstRow][firstCol] === emojiFaces[row][col]){
        matches++;
        document.getElementById("message").innerHTML = "✔️Match Found";
    } else {
        firstCell.innerHTML="?";
        cell.innerHTML = "?";
        document.getElementById("message").innerHTML = "✖️Try Again";
    }
    //Reset for next turn
    firstCell=null;
    firstRow=-1;
    firstCol=-1;
    displayStats();
    }
    
};

function displayStats(){
    document.getElementById("stats").innerHTML = 
    `Matches : ${matches} | Attempts: ${attempts}`;
};