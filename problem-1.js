function totalFine(fare) {
    if (typeof (fare) !== "number" || fare.toString()[0] === '-' || fare === 0) {
        return 'Invalid'
    }
    const fine = fare + fare * (20 / 100) + 30
    return fine
}
