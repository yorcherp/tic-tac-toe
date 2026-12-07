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
