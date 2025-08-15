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