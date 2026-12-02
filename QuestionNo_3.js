/// what are variables ?  whst is the difference B/W ver,let const ...?

/// ---> variable are use to store data .

//-------------------------------------------------------------

// => VAR
// var creates a function scoped variable , that varibale can accessed in the whole function .
function example() {
  if (true) {
    var count = 10;
    console.log(count); // output:10
  }

  console.log(count); // output:10
}

//-------------------------------------------------------------

//LET
// let creates a blocked Scoped Variable , variable can be accessed only in that where tha variable is decleared .

function example() {
  if (true) {
    let count = 10;
    console.log(count); // output:10
  }

  console.log(count); // uncaught error
}


//-------------------------------------------------------------

//CONST
// cosnt can be assign only once, and its value cannot be Changed .

const z = 10;
z = 20;
console.log(z);
