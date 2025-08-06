const countNeg = (numbers) => {
    let count = 0;
    for (let index = 0; index < numbers.length; index++) {
        if(numbers[index] < 0){
            count++;
        }
    }
    return count
}
