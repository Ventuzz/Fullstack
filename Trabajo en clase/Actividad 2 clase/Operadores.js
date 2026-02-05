// Operadores aritméticos
let a=10;
let b=3;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);

// Operadores de incremento y decremento
let x=5;
x++;
console.log(x);
x--;
console.log(x);

// Operadores de asignación compuesta
let total=10;
total+=5;
console.log(total);
total-=3;
console.log(total);
total*=2;
console.log(total);
total/=4;
console.log(total);

//operadores relacionales
console.log(a>b);
console.log(a<b);
console.log(a>=b);
console.log(a<=b);
console.log(a==b); //igualdad comparación de valores
console.log(a===b); //igualdad estricta comparación de valores y tipos
console.log(a!=b); //diferente comparación de valores
console.log(a!==b); //diferente estricta comparación de valores y tipos

// Operadores lógicos
//&& (AND)
//|| (OR)
//! (NOT)

let usuario="admin";
let password="1234";
if(usuario==="admin" && password==="1234"){
    console.log("Acceso concedido");
}

// Operador ternario
let edad=20;
let mensaje=edad>=18 ? "Eres mayor de edad" : "Eres menor de edad";
console.log(mensaje);

// Operador typeof
console.log(typeof a);