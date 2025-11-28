const Logic = require('logicjs');

const lvar = Logic.lvar,
    eq = Logic.eq,
    and = Logic.and,
    or = Logic.or,
    run = Logic.run;

function esAliado(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Robin")),
        and(eq(x, "Iron Man"), eq(y, "Spider-Man")),
        and(eq(x, "Wonder Woman"), eq(y, "Superman"))
    );
}

function esEnemigo(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Joker")),
        and(eq(x, "Spider Man"), eq(y, "Green Goblin")),
        and(eq(x, "Superman"), eq(y, "Lex Luthor"))
    );
}

function esMentor(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Robin")),
        and(eq(x, "Iron Man"), eq(y, "Spider-Man"))
    );
}

// --- CONSULTAS ---

console.log("Aliados de Batman:");
var x1 = lvar("x1");
run(
    esAliado("Batman", x1),
    x1
).forEach(console.log);


console.log("\nEnemigos de Superman:");
var x2 = lvar("x2");
run(
    esEnemigo("Superman", x2), 
    x2
).forEach(console.log);


console.log("\nMentor de Spider-Man:");
var x3 = lvar("x3");
run(
    esMentor(x3, "Spider-Man"), 
    x3
).forEach(console.log);


console.log("\nTodos los pares héroe-aliado:");
var h = lvar("Heroe");
var a = lvar("Aliado");

run(
    esAliado(h, a), 
    [h, a]
).forEach(r => console.log(r));