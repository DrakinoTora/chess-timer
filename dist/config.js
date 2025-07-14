document.addEventListener('DOMContentLoaded', () => {
    const selectionScreen = document.getElementById('selection-screen');
    const timerScreen = document.getElementById('timer-screen');
    const timeButtons = document.querySelectorAll('.time-btn');
    const customButton = document.getElementById('custom-btn');
    const resetButton = document.getElementById('reset-btn');

    const player1TimerDiv = document.getElementById('player1-timer');
    const player2TimerDiv = document.getElementById('player2-timer');
    const player1TimeDisplay = document.getElementById('time-display-1');
    const player2TimeDisplay = document.getElementById('time-display-2');

    //Kondisi awal
    let player1Time = 0;
    let player2Time = 0;
    let currentPlayer = 0; // 0 = Paused, 1 = Player 1, 2 = Player 2
    let timerInterval = null;
    const ACTIVE_COLOR = 'bg-green-600';
    const INACTIVE_COLOR = 'bg-gray-800';

    function formatTime(totalSeconds) {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${String(seconds).padStart(2, '0')}`;
    }

    function updateDisplay() {
        player1TimeDisplay.textContent = formatTime(player1Time);
        player2TimeDisplay.textContent = formatTime(player2Time);
    }

    function tick() {
        if (currentPlayer === 1) {
            player1Time--;
            if (player1Time <= 0) endGame(1);
        } else if (currentPlayer === 2) {
            player2Time--;
            if (player2Time <= 0) endGame(2);
        }
        updateDisplay();
    }

    function endGame(loser) {
        clearInterval(timerInterval);
        timerInterval = null;
        const loserName = loser === 1 ? 'Player 1' : 'Player 2';
        timerScreen.removeEventListener('click', switchPlayer);
        window.removeEventListener('keydown', handleKeyPress);
    }

    function switchPlayer() {
        if (player1Time <= 0 || player2Time <= 0) return;

        if (currentPlayer === 0) {
            currentPlayer = 1;
            timerInterval = setInterval(tick, 1000);
        } else if (currentPlayer === 1) {
            currentPlayer = 2;
        } else if (currentPlayer === 2) {
            currentPlayer = 1;
        }
        
        player1TimerDiv.classList.toggle(ACTIVE_COLOR, currentPlayer === 1);
        player1TimerDiv.classList.toggle(INACTIVE_COLOR, currentPlayer !== 1);
        player2TimerDiv.classList.toggle(ACTIVE_COLOR, currentPlayer === 2);
        player2TimerDiv.classList.toggle(INACTIVE_COLOR, currentPlayer !== 2);
    }

    function startGame(seconds) {
        player1Time = seconds;
        player2Time = seconds;
        currentPlayer = 0;
        
        updateDisplay();
        
        selectionScreen.classList.add('hidden');
        timerScreen.classList.remove('hidden');
        
        player1TimerDiv.classList.remove(ACTIVE_COLOR);
        player2TimerDiv.classList.remove(ACTIVE_COLOR);
        player1TimerDiv.classList.add(INACTIVE_COLOR);
        player2TimerDiv.classList.add(INACTIVE_COLOR);

        timerScreen.addEventListener('click', switchPlayer);
        window.addEventListener('keydown', handleKeyPress);
    }

    function resetGame() {
        clearInterval(timerInterval);
        timerInterval = null;
        
        timerScreen.classList.add('hidden');
        selectionScreen.classList.remove('hidden');
    }

    function handleKeyPress(event) {
        if (event.code === 'Space' && !timerScreen.classList.contains('hidden')) {
            event.preventDefault();
            switchPlayer();
        }
    }
    
    timeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const timeInSeconds = parseInt(button.dataset.time, 10);
            startGame(timeInSeconds);
        });
    });

    customButton.addEventListener('click', () => {
        const minutes = prompt("Masukkan waktu custom (menit):", "5");
        if (minutes && !isNaN(minutes) && minutes > 0) {
            startGame(parseInt(minutes, 10) * 60);
        } else if (minutes !== null) {
            alert("Harap masukkan angka yang valid.");
        }
    });

    resetButton.addEventListener('click', (event) => {
        event.stopPropagation();
        resetGame();
    });
});