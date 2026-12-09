// GAMEBOARD

const Gameboard = (function() { 
    //Variable privada
    ["", "", "", "", "", "", "", "", ""];
    
    // metodos publicos para exponer
    const getBoard = () => board;

    //Intenta colocar una ficha en el indice indicado
    const setCell = (index, playerMark) => {
        //validamos si la casilla esta libre
        if (board[index] === "") {
            board[index] = playerMark;
            return true; // la jugada es valida
        }
        return false; // la casilla esta ocupada
    }

    //Reinicia el tablero

    const resetBoard = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = "";
        }
    };
    return {
        getBoard,
        setCell,
        resetBoard
    };
})();

const createPlayer = (name, mark) => {
    return {name, mark} ;

};

const availableMarks = ["X", "O"];

const player2Mark = player1Mark === "X" ? "O" : "X";

const name1 = prompt("Nombre del Jugador 1:");
const mark1 = prompt(`${name1}, elige tu marca (X u O):`).toUpperCase();
const name2 = prompt("Nombre del Jugador 2:");

const[p1, p2] = setupGame(name1, mark1, name2)

const setupGame = (name1, chosenMark, name2) => {
    //1. Asignar la marca restante automaticamente
    const mark2 = chosenMark === "X" ? "O" : "X";

    //2. Crear los dos objetos jugador usando la Factory Function
    const player1 = createPlayer(name1, chosenMark);
    const player2 = createPlayer(name2, mark2);

    return [player1, player2];
};

//  Combinaciones ganadoras

const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],// Horizontales
    [0, 3, 6], [1, 4, 7], [2, 5, 8],// Verticales
    [0, 4, 8], [2, 4, 6]            // Diagonales
]

// Controlador de partida

const GameController = (function(playerOneName = "Jugador 1", playerTwoName = "Jugador 2") {
    //1. Crear los 2 jugadores usando la Factory Functions
    const players = [
        createPlayer(playerOneName, "X"),
        createPlayer(playerTwoName, "O")
    ];

    let activePlayer = players[0];
    let isGameOver = false;

    // Cambiar de turno
    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const getActivePlayer = () => activePlayer;

    // Comprobar si hay ganador usando el arreglo de combinaciones
    const checkWin = () => {
        const board = Gameboard.getBoard();
        return winningCombinations.some(combination => {
            return combination.every(index => board[index] === activePlayer.mark);
        });
    };

    // Comprobar si el tablero esta lleno sin ganador (empate)
    const checkTie = () => {
        const board = Gameboard.getBoard();
        return board.every(cell => cell !== "");
    };

    //2. Ejecutar un turno
    const playRound = (index) => {
        if (isGameOver) {
            console.log("El juego ya ha terminado. Reinicia para volver a jugar");
            return;
        };
    
        // Intentar colocar marca en el tablero
        const success = Gameboard.setCell(index, activePlayer.mark);

        if (!success) {
            console.log("Casilla ocupada. Elige otra.");
            return;
            };

        //3. Verificar condicion de victoria
        if (checkWin()) {
            isGameOver = true;
            console.log(`¡${activePlayer.name} ha ganado la partida! 🎉`);
            return;
        };
    
        //4. Verificar empate
        if(checkTie()) {
            isGameOver = true;
            console.log("¡Es un empate! 🤝");
        };

        // Si el juego sigue,l cambiamos de turno
        switchPlayerTurn();
        console.log(`Turno de: ${activePlayer.name}`);
    };
    
    const resetGame = () => {
        Gameboard.resetBoard();
        activePlayer = players[0];
        isGameOver = false;
    };

    return {
        playRound,
        getActivePlayer,
        resetGame
    };
})();