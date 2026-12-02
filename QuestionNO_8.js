// whta are the types of Condition statements of js ?

/*
====================================================
          JAVASCRIPT CONDITIONAL STATEMENTS
====================================================

Definition:

Conditional statements are used to make decisions
in a JavaScript program based on a condition.

The code runs differently depending on whether
the condition is TRUE or FALSE.

Example:

let age = 20;

if (age >= 18) {
    console.log("Adult");
}

Here:
age >= 18 → Condition
true      → "Adult" is printed


====================================================
        TYPES OF CONDITIONAL STATEMENTS
====================================================

There are mainly 5 types of conditional statements:

1. if statement
2. if...else statement
3. if...else if...else statement
4. Nested if statement
5. switch statement

The ternary operator is also commonly used as a
short form of simple if...else conditions.


----------------------------------------------------
1. IF STATEMENT
----------------------------------------------------

Definition:

The if statement executes a block of code only when
the given condition is true.

Syntax:

if (condition) {
    // code
}

Example:
*/

let age = 20;

if (age >= 18) {
    console.log("You are an adult");
}


/*
If the condition is false, the code inside the
if block will not execute.


----------------------------------------------------
2. IF...ELSE STATEMENT
----------------------------------------------------

Definition:

The if...else statement is used when we want to
execute one block if the condition is true and
another block if the condition is false.

Syntax:

if (condition) {
    // code if true
} else {
    // code if false
}

Example:
*/

let age1 = 16;

if (age1 >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}


/*
Output:

Minor


----------------------------------------------------
3. IF...ELSE IF...ELSE STATEMENT
----------------------------------------------------

Definition:

It is used when we have multiple conditions.

JavaScript checks the conditions from top to bottom.

The first condition that is true will execute.

Syntax:

if (condition1) {
    // code
} else if (condition2) {
    // code
} else {
    // code
}

Example:
*/

let marks = 75;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else {
    console.log("Grade C");
}


/*
Output:

Grade B


----------------------------------------------------
4. NESTED IF STATEMENT
----------------------------------------------------

Definition:

A nested if means an if statement inside another
if statement.

It is used when one condition depends on another
condition.

Example:
*/

let age2 = 20;
let hasId = true;

if (age2 >= 18) {

    if (hasId === true) {
        console.log("Entry allowed");
    }

}


/*
Here:

First condition:
age2 >= 18

Then inside it, another condition is checked:

hasId === true


----------------------------------------------------
5. SWITCH STATEMENT
----------------------------------------------------

Definition:

The switch statement is used to execute different
code based on the value of an expression.

It is useful when we need to compare one value
with multiple possible values.

Syntax:

switch (expression) {

    case value1:
        // code
        break;

    case value2:
        // code
        break;

    default:
        // code
}

Example:
*/

let day = 2;

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}


/*
Output:

Tuesday


----------------------------------------------------
WHAT IS BREAK?
----------------------------------------------------

The break statement stops the switch after a matching
case is executed.

Without break, JavaScript can continue executing
the following cases.


----------------------------------------------------
WHAT IS DEFAULT?
----------------------------------------------------

The default block executes when none of the cases
match the given value.


----------------------------------------------------
6. TERNARY OPERATOR
----------------------------------------------------

Definition:

The ternary operator is a short way to write a
simple if...else condition.

Syntax:

condition ? valueIfTrue : valueIfFalse

Example:
*/

let age3 = 20;

let result = age3 >= 18 ? "Adult" : "Minor";

console.log(result);


/*
Output:

Adult


*/