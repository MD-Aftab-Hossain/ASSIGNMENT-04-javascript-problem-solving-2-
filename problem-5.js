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

