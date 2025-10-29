//Game constants and variables//
let inputDir = {x:0, y:0};
let speed = 5;
let lastpaintTime = 0;
let score = 0;
let snakearr=[
    {x: 13, y: 15}
]

food = {x: 6, y: 7};

//Game Function//
function main(ctime){
    window.requestAnimationFrame(main);
    //  console.log(ctime);
    if((ctime - lastpaintTime )/1000 < 1 / speed){
        return;
    }
    lastpaintTime = ctime;
    gameEngine();
}

function iscollide(snake){
    //if you bump into yourself//
    for(let i= 1; i < snakearr.length; i++){
      if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
        return true;
      }
    }
    //if you bump into the wall//
    if(snake[0].x >= 18 || snake[0].x <=0 || snake[0].y >=18 || snake[0].y <=0){
        return true;
    }
}


function gameEngine(){
    //part 1: Updating tye snake array & food
    if(iscollide(snakearr)){
        inputDir = {x:0, y:0};
        alert("Game Over..Press any key to Play Again!!!");
        snakearr = [{x:13, y:15}];
        score = 0;

    }
    
    //if you have eaten the food ,increment the score and regeneerate the food//
    if(snakearr[0].y === food.y && snakearr[0].x === food.x){
        score += 1;
        scoreBox.innerHTML = "Score: " + score;
        snakearr.unshift({x: snakearr[0].x + inputDir.x, y:snakearr[0].y + inputDir.y});
        let a =2;
        let b=16;
        food = {x: Math.round(a + (b-a)* Math.random()), y: Math.round(a +(b-a)* Math.random())}
    }


    //Moving the snake//
    for(let i=snakearr.length -2;i >= 0;i--){
        snakearr[i+1] = {...snakearr[i]}
    }

    snakearr[0].x += inputDir.x;
    snakearr[0].y += inputDir.y; 


    //part 2: Display the snake and food
    //Display the snake
    board.innerHTML = "";
    snakearr.forEach((e, index)=>{
        snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
         snakeElement.style.gridColumnStart = e.x;
         if(index === 0){
            snakeElement.classList.add('head');
         }else{
              snakeElement.classList.add('snake');
         }
         board.appendChild(snakeElement);
    });
    //Display the food 
     foodElement = document.createElement('div');
        foodElement.style.gridRowStart = food.y;
         foodElement.style.gridColumnStart = food.x;
         foodElement.classList.add('food');
         board.appendChild(foodElement);
}


//main logic starts here//
window.requestAnimationFrame(main);
window.addEventListener('keydown', e =>{
    inputDir = {x: 0, y:1} //start the game
    switch(e.key) {
        case "ArrowUp":
            console.log("ArrowUp");
            inputDir.x = 0;
            inputDir.y = -1;
            break;
        case "ArrowDown":
            console.log("ArrowDown");
            inputDir.x = 0;
            inputDir.y = 1;
            break;
        case "ArrowLeft":
            console.log("ArrowLeft");
            inputDir.x = -1;
            inputDir.y = 0;
            break;
        case "ArrowRight":
            console.log("Arrowright");
            inputDir.x = 1;
            inputDir.y = 0;
            break;
            default:
                break;
    }

});