//1
function totalFine(fare) {
    if (typeof (fare) !== "number" || fare.toString()[0] === '-' || fare === 0) {
        return 'Invalid'
    }
    const fine = fare + fare * (20 / 100) + 30
    return fine
}

//2
function onlyCharacter(str) {
    if (typeof (str) !== 'string') {
        return 'Invalid'
    }
    let main = ''
    for (const x of str) {
        if (x !== ' ') {
            main = main + x
        }
    }
    const character = main.toUpperCase()
    return character
}


//3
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


//4
function isSame(arr1, arr2) {
    if (Array.isArray(arr1) === false || Array.isArray(arr2) === false) {
        return 'Invalid'
    }
    if (arr1.length === arr2.length) {
        for (const x of arr1) {
            if (arr2.includes(x) !== true) {
                return false
            }
            else {
                continue
            }
        }
        return true
    }
    return false
}


//5
function resultReport(marks) {
    if (Array.isArray(marks) === false) {
        return 'Invalid'
    }
    if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 }
    }
    const passMarks = []
    const failMarks = []
    let sum = 0
    for (const num of marks) {
        sum = num + sum
        if (num >= 40) {
            passMarks.push(num)
        }
        else {
            failMarks.push(num)
        }
    }
    const average = sum / marks.length
    const report = {
        finalScore: Math.round(average), pass: passMarks.length, fail: failMarks.length
    }
    return report
}


