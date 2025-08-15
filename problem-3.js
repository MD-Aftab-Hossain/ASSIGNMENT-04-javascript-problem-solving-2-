function bestTeam(player1, player2) {
    if (typeof (player1) !== 'object' || typeof (player2) !== 'object') {
        return 'Invalid'
    }
    const wrong1 = player1.foul + player1.cardY + player1.cardR
    const wrong2 = player2.foul + player2.cardY + player2.cardR
    if(wrong1>wrong2){
        return player2.name
    }
    if(wrong1===wrong2){
        return 'Tie'
    }
    return player1.name
}
