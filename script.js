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