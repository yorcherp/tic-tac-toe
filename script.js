// GAMEBOARD

const Gameboard = (function() { 
    //Variable privada
    const board = ["", "", "", "", "", "", "", "", ""];
    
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
    const GameController = (function() { 
        // 1\. VARIABLES DE ESTADO (Al inicio del módulo) 
        let players = [
            createPlayer("Jugador 1", "X"), 
            createPlayer("Jugador 2", "O") 
        ];
        let activePlayer = players[0]; 
        let isGameOver = false; 
        let winner = null;         // 👈 NUEVA VARIABLE: Guarda al ganador o "tie" (empate)

        // 2\. MÉTODOS DE LECTURA DE ESTADO
        const switchPlayerTurn = () => { 
            activePlayer = activePlayer === players[0] ? players[1] : players[0]; 
        }; 
        
        const getActivePlayer = () => activePlayer; 
        const getIsGameOver = () => isGameOver; // 👈 NUEVO 
        const getWinner = () => winner; // 👈 NUEVO
        const getPlayers = () => players;

        // 3\. COMPROBACIONES
        const checkWin = () => { 
            const board = Gameboard.getBoard(); 
            return winningCombinations.some(combination => {
                return combination.every(index => board[index] === activePlayer.mark);
            });
        };
        const checkTie = () => {
            const board = Gameboard.getBoard(); 
            return board.every(cell => cell !== ""); 
        };
        
        //4\. LÓGICA DE CADA TURNO 
        
        const playRound = (index) => {
            if (isGameOver) return;
                const success = Gameboard.setCell(index, activePlayer.mark); 
            if (!success) return;

            // Si alguien gana, guardamos el jugador activo en 'winner'
            if (checkWin()) { 
                isGameOver = true; 
                winner = activePlayer; // 👈 ACTUALIZADO return; 
                return;    
            } 
            
            // Si hay empate, guardamos "tie" en 'winner' 
            if (checkTie()) { 
                isGameOver = true; 
                winner = "tie"; // 👈 ACTUALIZADO 
                return; 
            } 
        
        switchPlayerTurn();
     }; 
        
     // 5\. INICIAR O REINICIAR LA PARTIDA CON NUEVOS NOMBRES 
        const startNewGame = (p1Name, p2Name) => { // 👈 NUEVA FUNCIÓN 
            players = [ 
                createPlayer(p1Name || "Jugador 1", "X"), 
                createPlayer(p2Name || "Jugador 2", "O") 
            ]; 
            activePlayer = players[0]; 
            isGameOver = false; 
            winner = null; 
            Gameboard.resetBoard(); 
        };
        
    //6\. OBJETO DE RETORNO (Exponemos lo que displayController necesita) 
    return { 
        playRound, 
        getActivePlayer, 
        getIsGameOver,
        getWinner,
        startNewGame,
        getPlayers
    }; 
})();

//Modulo displaycontroller//

const displayController = (function() {
    const boardElement = document.getElementById("board");
    const statusElement = document.getElementById("status-display");
    const restartBtn = document.getElementById("restart-btn");

    const startForm = document.getElementById("start-form");
    const player1Input = document.getElementById("player1");
    const player2Input = document.getElementById("player2");

    startForm.addEventListener("submit", (event) =>{
        event.preventDefault();
        const player1Name = player1Input.value.trim();
        const player2Name = player2Input.value.trim();
        
        GameController.startNewGame(player1Name, player2Name);

        updateDisplay();
    })


        //Escuchar evento del boton reiniciar
    restartBtn.addEventListener("click", () => {
        const players = GameController.getPlayers();

        GameController.startNewGame(
            players[0].name,
            players[1].name    
        );
        updateDisplay();
    });

    const updateDisplay = () => {
        // Limpiamos el contenido previo del tablero
        boardElement.innerHTML = "";
        const board = Gameboard.getBoard();
        const activePlayer = GameController.getActivePlayer();

        //Actualizamos mensaje de estado
        if (GameController.getIsGameOver()) {

            if(GameController.getWinner() === "tie") {
                statusElement.textContent = "La partida quedo en empate";
            } else {
                statusElement.textContent = 
                `¡${GameController.getWinner().name} (${GameController.getWinner().mark}) ha ganado!`;
            }

        } else {
                statusElement.textContent =
                `Turno de: ${activePlayer.name} (${activePlayer.mark})`
        };

        //Renderizamos cada celda
        board.forEach((cellValue, index) => {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.index = index;
            cell.textContent = cellValue;
            
            //Escuchamos el click en cada casilla
            cell.addEventListener("click", () => {
            GameController.playRound(index);
            updateDisplay(); // Volvemos a renderizar el estado actualizado
            });

            boardElement.appendChild(cell);
        });
        };

    updateDisplay();

    return {
        updateDisplay
    };
})();