const container = document.querySelector('#container');


function Gameboard(){
    const rows = 3;
    const columns = 3;
    const board = [];


    for (let i = 0; i < rows; i++){
        board[i] = [];
        for(let j = 0; j < columns; j++){
            board[i].push(Cell());
        }
    }


    // const resetButton = document.querySelector('#reset-button');
    // resetButton.addEventListener('click', () => {
    //     board[0].fill(0);
    //     board[1].fill(0);
    //     board[2].fill(0);


    // })



    const getBoard = () => board;

    // check if the specified row, column is available or not 


    const dropToken = (row, column, player) => {
        if(board[row][column].getValue() === 1 || board[row][column].getValue() === 2){
            console.log('Move already made!');
            return;
        } else if(board[row][column].getValue() === 0){
            board[row][column].addToken(player);
            return false;
        } else {
            return;
        }
    };

    const printBoard = () => {
        const boardWithCellValues = board.map((row) => row.map((cell) => cell.getValue()))
        console.log(boardWithCellValues);
    };

    // horizontal wins start and end on each row
    // vertical wins start and end on each column
    // diagonal wins start/end on index 0 or 2 of row index zero and two crosses index one of column 1


    const checkForWin = (playerName, playerToken) => {
        for(let r = 0; r < 3; r++){

                if(board[r][0].getValue() === playerToken && 
                    board[r][1].getValue() === playerToken &&
                    board[r][2].getValue() === playerToken)
                    {
                        console.log(`${playerName} won! Horizontal win`);
                        return true;
                    }
                
                }
        
        
                    for(let c = 0; c < 3; c++){
                        if(board[0][c].getValue() === playerToken &&
                            board[1][c].getValue() === playerToken &&
                            board[2][c].getValue() === playerToken){
                                console.log(`${playerName} won! vertical win`);
                                return true;
                            }
                    }
                
        
                
                        if(
                            board[0][0].getValue() === playerToken && 
                            board[1][1].getValue() === playerToken &&
                            board[2][2].getValue() === playerToken){
                                console.log(`${playerName} won! left down vertical`);
                                return true;
        
                            }
                  
        
              
                        if(
                            board[0][2].getValue() === playerToken && 
                            board[1][1].getValue() === playerToken &&
                            board[2][0].getValue() === playerToken){
                                console.log(`${playerName} won! right down vertical`);
                                return true;
        
                            }
        
                            return false;
                        }
        
                
        

    const checkForTie = () => {
        const allCells = board.flat();

        const hasEmptyCell = allCells.some(cell => cell.getValue() === 0);

        return !hasEmptyCell;
    }

    const resetBoard = () => {
        board.forEach(row => row.forEach(cell => cell.reset()));
    };
   



    return {getBoard, dropToken, printBoard, checkForWin, checkForTie, resetBoard};
}



function Cell() {
    let value = 0;

    const addToken = (player) => {
        value = player;
    }

    const getValue = () => value;

    const reset = () => {
        value = 0;
    }

    return{
        addToken,
        getValue,
        reset
    };
}




// scoreboard
const playerOneScore = document.querySelector('#player-one-score')
const playerTwoScore = document.querySelector('#player-two-score')



function GameController(
    playerOneName = 'Player One',
    playerTwoName = 'Player Two'
){
    const board = Gameboard();


    const players  = [
        {
            name: playerOneName,
            token: 1
        },
        {
            name: playerTwoName,
            token: 2
        }
    ];


    const submit = document.querySelector('#name-submit')


    submit.addEventListener('click', () => {
        const firstName = document.querySelector('#first-name-input');
        const secondName = document.querySelector('#second-name-input');
        const scoreboardNameOne = document.querySelector('#scoreboard-name-one');
        const scoreboardNameTwo = document.querySelector('#scoreboard-name-two');
        const inputContainer = document.querySelector('.input-container');
        const submitButton = document.querySelector('#name-submit');
        
        const firstNameVal = firstName.value;
        const secondNameVal = secondName.value;
        scoreboardNameOne.textContent = firstNameVal;
        scoreboardNameTwo.textContent = secondNameVal;
        inputContainer.remove();
        submitButton.remove();
        resetButton.classList.remove('display-none');


            



                players[0].name = firstNameVal;
                players[1].name = secondNameVal;
        
                firstName.value = '';
                secondName.value = '';
        
                playerOneScore.textContent = '0';
                playerTwoScore.textContent = '0';


                redrawBoard(); 
                
                document.body.style.background = 'linear-gradient(white, #00BFFF)';
                const title = document.querySelector('#title');
                title.style.color = '#004687';
                scoreboardNameOne.style.color = '#004687';
                scoreboardNameTwo.style.color = '#004687';
                
})
                
                
                    let activePlayer = players[0];
                
                    let isGameOver = false;

                    const resetGame = () => {
                        board.resetBoard();
                        activePlayer = players[0];
                        isGameOver = false;
                        printNewRound();
                    };

                
                    const switchPlayerTurn = () => {
                        activePlayer = activePlayer === players[0] ? players[1] : players[0];
                    }
                
                    const getActivePlayer = () => activePlayer;
                
                    const printNewRound = () => {
                        board.printBoard();
                        console.log(`${getActivePlayer().name}'s turn.`)
                    };
                    
                    
                    const playRound = (row, column) => {
                        if(isGameOver) return;
                        console.log(
                        `Dropping ${getActivePlayer().name}'s token into row ${row} column ${column}...`
                
                        );
                
                
                        if(board.dropToken(row, column, getActivePlayer().token) === false){
                            if(board.checkForWin(getActivePlayer().name, getActivePlayer().token)){
                                board.printBoard();
                                console.log('game over')
                                container.innerHTML = '';
                                container.textContent = `${getActivePlayer().name} won!`;
                                isGameOver = true;
                                let playerOneDisplay = parseInt(playerOneScore.textContent);
                                let playerTwoDisplay = parseInt(playerTwoScore.textContent);
                                if(getActivePlayer().token === 1) {
                                    playerOneScore.textContent = playerOneDisplay + 1
                                } else if(getActivePlayer().token === 2){
                                    playerTwoScore.textContent = playerTwoDisplay + 1
                                }
                                return;
                            }
                            if(board.checkForTie()){
                                console.log('its a tie')
                                container.innerHTML = '';
                                container.textContent = `It's a tie!`;
                                board.printBoard();
                                isGameOver = true;
                                return;
                            }
                
                            switchPlayerTurn();
                            printNewRound();
                        } else {
                            board.printBoard();
                        }
                    };

       
                    printNewRound();
                    
                        return{
                            playRound,
                            getActivePlayer,
                            getBoard: board.getBoard,
                            getIsGameOver: () => isGameOver,
                            resetGame
                    
                        };
                        
                        
                    }
                    

                    
                    
                    
                    const controller = GameController();
                    const board = Gameboard();
                    const resetButton = document.querySelector('#reset-button');

                    const redrawBoard = () => {
                        container.textContent = '';
           
                        let gameRow = document.createElement('div');
                        let gameRowTwo = document.createElement('div');
                        let gameRowThree = document.createElement('div');
                        for(let i = 0; i < 3; i++){
                            let myDiv = document.createElement('div');
                            myDiv.id = 'div-' + i;
                            gameRow.appendChild(myDiv);
                            container.appendChild(gameRow);
                        }
                        for(let i = 3; i < 6; i++){
                            let myDiv = document.createElement('div');
                
                
                            myDiv.id = 'div-' + i;
                
                            if(myDiv.id === 'div-1'){
                
                            }
                
                            gameRowTwo.appendChild(myDiv);
                
                            container.appendChild(gameRowTwo);
                        }
        
                        for(let i = 6; i < 9; i++){
                            let myDiv = document.createElement('div');
                
                
                            myDiv.id = 'div-' + i;
                
                            gameRowThree.appendChild(myDiv);
                
                            container.appendChild(gameRowThree);
                            }
                
                        display.buttonPress();
                
                            }

                    resetButton.addEventListener('click', () => {
                        controller.resetGame();
                        redrawBoard();


                    })


                    
                   


        

                    function DisplayGame() {
                    
                        const gameArray = controller.getBoard();
                    
                        const renderArray = (div, row, col) => {
                    
                    
                            if(controller.getIsGameOver() || gameArray[row][col].getValue() !== 0){
                                console.log('Move is not allowed!');
                                return;
                            }
                
                            // const currentPlayer = controller.getActivePlayer();
                
                            controller.playRound(row, col);
                
                            const arrayVal = gameArray[row][col].getValue();
                
                            if(arrayVal === 1){
                                div.textContent = 'X';
                            } else if(arrayVal === 2){
                                div.textContent = 'O';
                            }
                
                        }
                        
                        
                        const buttonPress = () => {
                           
                            for(let i = 0; i < 9; i++){
                                const div = document.querySelector(`#div-${i}`);
                    
                                div.addEventListener('click', () => {
                                    const row = Math.floor(i / 3);
                                    const col = i % 3;
                                    renderArray(div, row, col);
                    
                                })
                            }
                    
                    
                        }
                    
                    
                        return {buttonPress}
                    } 
                    
                    
                    
                    
                    
                    const display = DisplayGame();
                
                      
                        
                        
                
                       
                        
                           
                        
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    // display.addToDom();
                    // display.buttonPress();
                    
                    
                    
                    
                    
                    // how can we access get value from within the gameboard function?
                    
                    // create a container
                    // create 9 divs divide into threes
                    // center and give width/height
                    // add borders where necessary
                    // add event listeners to divs
                    // if div is clicked it fills the game.playRound() function with applicable row, column index
                    // display which players turn it is
                    // display if someone wins
                    // display if theres a tie
                    // display if you can't make a turn turn the borders red
                    // each player has a different color
                    
                    
                    
                    
                    
                    // create inputs for names
                    // include a button to start/restart the game
                    // add display element to show results upon game end
                    
                    // add names to display on submit 
                    
                    // document.container.innerHTML = '';
                    // container.textContainer = 'Game Over';
                    
                    // find new font
                    
                    // change color scheme when button pressed









   
      
            
        





