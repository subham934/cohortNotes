// let a: number = 5;

// // a = "raju"

// let b: any = 25
// b = "raju" // allowed because b is of type any
// console.log(a)
// console.log(b)


// let x: number = 10;
// // x= "rowdy" // not allowed because x is of type number , we will get a type error if we try to assign a string to it
// console.log(x)
    

// let de = "dev";
// // de = 23 // this will throw error because de is inferred to be of type string
// console.log(de)
    

// // tuple 

// let tupleExample: [number, string, boolean] = [1, "hello", true]; // tuple with a number, string, and boolean

// console.log(tupleExample)
// //enum
// enum Color {
//     Red,
//     Green,
//     Blue
// }

// let c: Color = Color.Green; // using the enum value

// console.log(c)


// // any vs unknown vs never

// let anyVar: any = 10;
// anyVar = "hello"; // allowed because anyVar is of type any

// let unknownVar: unknown = 20;
// unknownVar = "world"; // allowed because unknownVar is of type unknown

// // let neverVar: never; // never type cannot have any value assigned to it

// console.log(anyVar)
// console.log(typeof anyVar)
// console.log(unknownVar)
// console.log(typeof unknownVar)


// // union 

// let unionVar: number | string | null = 10; // can be either number or string
// unionVar = "kiki"; // allowed because unionVar can be a string
// console.log(unionVar)
// console.log(typeof unionVar)

// unionVar = 42; // allowed because unionVar can also be a number
// console.log(unionVar)
// console.log(typeof unionVar)

// unionVar = null; // allowed because unionVar can also be null
// console.log(unionVar)

// console.log(typeof unionVar)


let pp:unknown = "10";
// let pp:any = "10";
pp= 90
if(typeof pp === "number") {
    console.log("pp is a number");
}

console.log(typeof pp)


function add(a: number, b: number): number {
return a + b;
}

console.log(add(5, 10));