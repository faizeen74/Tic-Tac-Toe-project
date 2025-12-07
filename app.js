document.addEventListener('DOMContentLoaded',()=>{

let board=['','','','','','','','',''];
let currentPLayer='x'
let activeGame=true

let scores={
    player:0,
    computer:0,
    ties:0,
}

const cells = document.querySelectorAll('.cell')
const statusElement = document.querySelector('#status')
const restartBtn = document.querySelector('#restart-btn')
const playerScore = document.querySelector('#player-score')
const computerScore = document.querySelector('#computer-score')
const tieScore = document.querySelector('#ties-score')

const winningCombination=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
]

cells.forEach(cell => {
    cell.addEventListener('click', ()=>handleCellClick(cell))
})

restartBtn.addEventListener('click',restartGame)

function handleCellClick(cell){
    const index = cell.getAttribute('data-index')
    if(board[index] != '' || !activeGame) return

    board[index] = currentPLayer
    cell.textContent = currentPLayer
    cell.classList.add(currentPLayer)

    if(checkWin()){
        endGame(false)
        return
    }

    if(checkDraw()){
        endGame(true)
        return
    }

    currentPLayer='o'
    statusElement.textContent="Computer's Turn (o)"
    setTimeout(computerMove,500)
}

function computerMove(){
    if(!activeGame) return

    const bestMove = findBestMove()
    board[bestMove] = currentPLayer
    cells[bestMove].textContent = currentPLayer
    cells[bestMove].classList.add('o')

    if(checkWin()){
        endGame(false)
        return
    }

    if(checkDraw()){
        endGame(true)
        return
    }

    currentPLayer='x'
    statusElement.textContent="Your Turn (x)"
}

function findBestMove(){
    // try to win
    for(let i=0;i<board.length;i++){
        if(board[i]===''){
            board[i]='o'
            if(checkWin()){
                board[i]=''
                return i
            }
            board[i]=''
        }
    }

    // block player from winning
    for(let i=0;i<board.length;i++){
        if(board[i]===''){
            board[i]='x'
            if(checkWin()){
                board[i]=''
                return i
            }
            board[i]=''
        }
    }

    if(board[4]==='') return 4;

    const corners=[0,2,6,8]
    const availableCorners=corners.filter(c=>board[c]==='')
    if(availableCorners.length>0){
        return availableCorners[Math.floor(Math.random()*availableCorners.length)]
    }

    const edges=[1,3,5,7]
    const availableEdges=edges.filter(e=>board[e]==='')
    if(availableEdges.length>0){
        return availableEdges[Math.floor(Math.random()*availableEdges.length)]
    }

    const availableMoves=board.map((c,i)=> c==='' ? i : null).filter(i=>i!=null)
    return availableMoves[Math.floor(Math.random()*availableMoves.length)]
}

function checkWin(){
    return winningCombination.some(comb => {
        return comb.every(i => board[i]===currentPLayer)
    })
}

function checkDraw(){
    return board.every(cell => cell!=='')
}

function endGame(isDraw){
    activeGame = false
    restartBtn.classList.remove('hidden')

    if(isDraw){
        statusElement.textContent="Draw"
        scores.ties++
        tieScore.textContent=scores.ties
    }else{
        if(currentPLayer==='x'){
            statusElement.textContent="You Win!"
            scores.player++
            playerScore.textContent=scores.player
        }else{
            statusElement.textContent="Computer Wins!"
            scores.computer++
            computerScore.textContent=scores.computer
        }
    }
}

function restartGame(){
    board=['','','','','','','','','']
    currentPLayer='x'
    activeGame=true

    statusElement.textContent="Your Turn (x)"
    restartBtn.classList.add('hidden')

    cells.forEach(cell=>{
        cell.textContent=''
        cell.classList.remove('x','o')
    })
}

})