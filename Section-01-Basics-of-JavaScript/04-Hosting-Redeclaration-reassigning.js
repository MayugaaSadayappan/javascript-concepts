/**
 * Why Use or Avoid var?
 * var is considered less safe than let or const due to its function scope and re-declaration ability.
 */

//Redeclaration and Re-assigning
var data; //declaration
data = "info1"; //assigning
var data; //Redeclaration
data = "info2"; //re-assigning
console.log(data);
 
let a; //declaration
//let a; //redeclaration
a = 12; //assigning
a = 98; //reassigning
console.log(a);

const PI = 3.14;
//const PI = 3.14; 

//Hoisting
console.log(name1); //undefined
var name1 = "krishu";
console.log(name1);

let name2 = "krish";
console.log(name2);

const PI1 = 3.14;

//Function scope and Block scope
/**
 * Function scope:
 * Syntax:
 * function function_name(){
 *      statement;
 * }
 * function_name();-->function call
 * 
 * Block scope:
 * Syntax:
 * function function_name(){
 *       if(condition){
 *            statement;--->block scope
 *       }
 * }
 * function_name();-->function call
 */

//Hoisting with Function
greet();
function greet(){
    console.log("Hello");
}

//Hoisting with Function Expressions
//sayHello();--->Uncaught type error(Reference error)
var sayHello = function(){
    console.log("Function Expression");
}
sayHello();

//Real-Time Example for Hoisting
function processData(){
    if(true){
        console.log(data); //Undefined
        var data = "Data Loaded";
        console.log(data); //Data Loaded
    }
}
processData();

//Re-Declaration with Function scope
function test(){
    var data1 = 25;
    var data1 = 35; //Allowed
    console.log(data1); //35
}
test();

//Re-Decalartion in Different Scope
let num1 = 10;
{
    let num1 = 20;
    console.log(num1); //20
}
console.log(num1); //10

/*var num1 = 10;
{
    var num1 = 20;
    console.log(num1);
}
console.log(num1);*/

//Reassigning in array using const
const arr = [1, 2, 3];
arr[0] = 10;
console.log(arr); // arr[10, 2, 3]

//Reassigning properties in const Objects
const obj = {name: "Adam", age:23};
obj.age = 30;
console.log(obj); //{name: "Adam", age:30}

//Reassigning in loops
let sum = 0;
for(i=0; i<=5;i++) {
    sum+=i; //reassign sum in each iteration
}
console.log(sum); //15





