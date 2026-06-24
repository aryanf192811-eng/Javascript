let name = "Aryan";
let level = 5;
let msg1 = `player: ${name},Level:${level}`;
console.log(msg1);

let msg2 = `${name} has ${level > 3 ? "high" : "low"} level!`;
console.log(msg2);

let city = "delhi";
console.log(city.length);
console.log(city.toUpperCase());
console.log(city.toLowerCase());


// console.log("javascript".slice(0, 4));
// console.log("javascript".slice(4));
// console.log("javascript".slice(-6));

console.log("hello world".replace("world", "aryan"));
console.log("hello world".includes("world"));
console.log("hello world".includes("nine"));
console.log("javascript".indexOf("script"));
console.log("hello".indexOf("l"));

console.log("apple,banana,cherry".split(","));
console.log("       hello".trim());

let str1 = "hello";
let str2 = "hi";
let str3 = "nine";
console.log(str1.concat(str2, str3));

let str = "string";
console.log(str[2]);