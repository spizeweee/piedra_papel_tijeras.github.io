let playScore = 0;
let computerScore = 0;

function play(choice){
    const choices = ['piedra', 'papel', 'tijera'];
    const computerChoices = choices[Math.floor(Math.random() * 3)]

    const resultdiv = document.getElementById('result')

    if(choice === computerChoice){
        resultdiv.textContent = 'empate! ambos eligieron:', choice;
    }else if(
        (choice === 'piedra' && computerChoices === 'tijera') ||
        (choice === 'tijera' && computerChoices === 'papel') ||
        (choice === 'papel' && computerChoices === 'piedra') 
    ){  
        playScore++;
        resultdiv.textContent = 'Ganaste!'
    } else {
        computerScore++;
        resultDiv.textContent = 'perdiste:((('
    }

    document.getElementById('player-score').textContentContent = playerScore;
    document.getElementById('computer-score').textContent = computerScore;
}