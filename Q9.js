const calcAverage = (numbers) => {
    let sum = 0;
    for (let index = 0; index < numbers.length; index++) {
        sum += numbers[index] 
    }
    let avg = sum / numbers.length;
    return avg
}

