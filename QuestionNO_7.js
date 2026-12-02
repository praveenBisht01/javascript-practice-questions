// what are operators? what are the types fo operators in js ?

/*
====================================================
                JAVASCRIPT OPERATORS
====================================================

Definition:

Operators are special symbols or keywords used to
perform operations on values or variables.

Example:

let a = 10;
let b = 5;

let result = a + b;

Here:
+  → Operator
a  → Operand
b  → Operand


====================================================
              TYPES OF OPERATORS
====================================================

There are mainly 8 types of operators in JavaScript:

1. Arithmetic Operators
2. Assignment Operators
3. Comparison Operators
4. Logical Operators
5. Unary Operators
6. Ternary Operator
7. Bitwise Operators
8. Nullish Coalescing Operator


----------------------------------------------------
1. ARITHMETIC OPERATORS
----------------------------------------------------

Definition:

Arithmetic operators are used to perform
mathematical calculations.

Operators:

+   Addition
-   Subtraction
*   Multiplication
/   Division
%   Modulus (remainder)
**  Exponentiation

Example:
*/

let a = 10;
let b = 3;

console.log(a + b);  // 13
console.log(a - b);  // 7
console.log(a * b);  // 30
console.log(a / b);  // 3.333...
console.log(a % b);  // 1
console.log(a ** b); // 1000


/*
----------------------------------------------------
2. ASSIGNMENT OPERATORS
----------------------------------------------------

Definition:

Assignment operators are used to assign or update
values in variables.

Operators:

=   Assign
+=  Add and assign
-=  Subtract and assign
*=  Multiply and assign
/=  Divide and assign
%=  Modulus and assign

Example:
*/

let x = 10;

x += 5;  // x = x + 5
console.log(x); // 15

x -= 3;  // x = x - 3
console.log(x); // 12

x *= 2;  // x = x * 2
console.log(x); // 24


/*
----------------------------------------------------
3. COMPARISON OPERATORS
----------------------------------------------------

Definition:

Comparison operators are used to compare two values.

They return either true or false.

Operators:

==   Equal to
===  Strictly equal to
!=   Not equal to
!==  Strictly not equal to
>    Greater than
<    Less than
>=   Greater than or equal to
<=   Less than or equal to

Example:
*/

let p = 10;
let q = 20;

console.log(p == q);   // false
console.log(p === q);  // false
console.log(p != q);   // true
console.log(p > q);    // false
console.log(p < q);    // true
console.log(p >= q);   // false
console.log(p <= q);   // true


/*
IMPORTANT:

==  → Checks value only after type conversion
=== → Checks both value AND data type

Example:
*/

console.log(10 == "10");  // true
console.log(10 === "10"); // false


/*
----------------------------------------------------
4. LOGICAL OPERATORS
----------------------------------------------------

Definition:

Logical operators are used to combine or reverse
conditions.

Operators:

&&  AND
||  OR
!   NOT

Example:
*/

let age = 21;
let hasId = true;

console.log(age >= 18 && hasId); // true
console.log(age >= 18 || hasId); // true
console.log(!hasId);             // false


/*
&& (AND):

Returns true when ALL conditions are true.


|| (OR):

Returns true when AT LEAST ONE condition is true.


! (NOT):

Reverses the boolean value.

true  → false
false → true


----------------------------------------------------
5. UNARY OPERATORS
----------------------------------------------------

Definition:

Unary operators work on only ONE operand.

Common unary operators:

++  Increment
--  Decrement
typeof
!

Example:
*/

let count = 10;

count++;
console.log(count); // 11

count--;
console.log(count); // 10

console.log(typeof count); // number


/*
----------------------------------------------------
6. TERNARY OPERATOR
----------------------------------------------------

Definition:

The ternary operator is a short way of writing
an if-else condition.

Syntax:

condition ? valueIfTrue : valueIfFalse

Example:
*/

let age1 = 20;

let result = age1 >= 18 ? "Adult" : "Minor";

console.log(result); // Adult


/*
----------------------------------------------------
7. BITWISE OPERATORS
----------------------------------------------------

Definition:

Bitwise operators perform operations on the binary
representation of numbers.

Common operators:

&   AND
|   OR
^   XOR
~   NOT
<<  Left Shift
>>  Right Shift

Example:
*/

let num1 = 5; // Binary: 101
let num2 = 3; // Binary: 011

console.log(num1 & num2); // 1
console.log(num1 | num2); // 7
console.log(num1 ^ num2); // 6


/*
----------------------------------------------------
8. NULLISH COALESCING OPERATOR
----------------------------------------------------

Operator:

??

Definition:

The nullish coalescing operator returns the value
on the left if it is NOT null or undefined.

Otherwise, it returns the value on the right.

Example:
*/

let username = null;

let name = username ?? "Guest";

console.log(name); // Guest


/*
====================================================
                  QUICK SUMMARY
====================================================

1. Arithmetic
   → Mathematical calculations
   → + - * / % **

2. Assignment
   → Assign/update values
   → = += -= *= /= %=

3. Comparison
   → Compare values
   → == === != !== > < >= <=

4. Logical
   → Combine conditions
   → && || !

5. Unary
   → Works with one operand
   → ++ -- typeof !

6. Ternary
   → Short form of if-else
   → condition ? true : false

7. Bitwise
   → Works with binary values
   → & | ^ ~ << >>

8. Nullish Coalescing
   → Handles null/undefined
   → ??
====================================================
*/