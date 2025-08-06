// instance of color
let lightColor = 'red'
let action = "" 

// Using If-Else
if(lightColor === 'red'){
    action = "STOP"
}
else if(lightColor === 'yellow'){
    action = "GET READY"
}
else if(lightColor === 'green'){
    action = "GO"
}

console.log(action)

// Using switch
switch (lightColor){
    case 'red':
        action = "STOP"
        break;
    case 'yellow':
        action = "GET READY"
        break;
    case 'green':
        action = "GO"
        break;
    default:
        action = ""
}

console.log(action);