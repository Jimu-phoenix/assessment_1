const showDataType = (variable) => {
    console.log(`${variable}, ${typeof variable}`);
}

// number
let age = 21;
showDataType(age);

//string
let name = "John";
showDataType(name)

//Boolean
let isRegistered = true;
showDataType(isRegistered);

//object
let student = {
    name: "John Banda",
    modules: ['DSA', 'PRG'],
}
showDataType(student);

// array object
let grades = [82, 76, 71, 75, 76, 80];
showDataType(grades);


