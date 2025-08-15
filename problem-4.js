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


