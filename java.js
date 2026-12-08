/*Implementing the advance features of javascript
1)Demonstrate var,let and const keywords*/


// 1.var
var a = 10;
console.log("a:", a);
a = 20;
console.log("Updated a:", a);
var a=30;
console.log("redeclaration of a",a);

// 2.let
let b = 30;
console.log(" b:", b);

b = 40;
console.log("Updated b:", b);

// 3.const
const c = 50;
console.log("c:", c);

// 4. Block scope demonstration
{
    var x = 100;
    let y = 200;
    const z=300;

}

console.log("Var x:", x);
