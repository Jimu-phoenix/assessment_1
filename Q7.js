// instance of language
let language = 'tumbuka'
let greeting = "" 

// Using If-Else
if(language === 'tumbuka'){
    greeting = "Muli Wuli?"
}
else if(language === 'yao'){
    greeting = "Muli uli?"
}
else if(language === 'chichewa'){
    greeting = "Muli Bwanji?"
}

console.log(greeting)

// Using switch
switch (language){
    case 'tumbuka':
        greeting = "Muli Wuli?"
        break;
    case 'yao':
        greeting = "Muli uli?"
        break;
    case 'chichewa':
        greeting = "Muli Bwanji?"
        break;
    default:
        greeting = ""
}

console.log(greeting);