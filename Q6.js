for (let index = 0; index < 10; index++) {
    
    // Skipping this execution if condition is met
    if(index === 5){
        continue;
    }
    // Stops the loop completely if condition is met
    else if(index === 7){
        break;
    }
    else{
        console.log(index)
    }
    
}