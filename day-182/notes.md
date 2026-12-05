Today, we'll do typescript

Typescript is neither a language nor a framework or library. 
It is a superset of JavaScript that adds static types.

Static types help catch errors at compile time rather than at runtime, making code more robust and easier to maintain.

Typescript also provides features like interfaces, enums, and generics, which are not available in plain JavaScript.

JS is a dynamically typed language, meaning types are checked at runtime rather than at compile time.

In contrast, Typescript's static typing allows developers to catch type-related errors during development, before the code is executed.

This can lead to fewer runtime errors and improved code quality, especially in large codebases.

However, it's important to note that Typescript requires a compilation step to convert the code into plain JavaScript that can run in any JavaScript environment.

This compilation step is handled by the TypeScript compiler (`tsc`), which checks for type errors and generates the corresponding JavaScript code.

In summary, TypeScript enhances JavaScript with static typing, enabling developers to catch errors early, improve code quality, and leverage advanced language features, while still ultimately producing standard JavaScript that can run anywhere.

The typescript source code is written in `.ts` files, it will then reach process followed by emitter, where the compiler checks for type errors and generates the corresponding JavaScript code.

lets break down the compilation process in TypeScript.behind the scenes of the TypeScript we have :
1. the code
2. Lexer (Lexical Analysis) - This stage breaks the code into tokens, which are the smallest units of meaning, like keywords, operators, and identifiers.
Eg: 
```ts
let x: number = 5;
```
Tokens: `let`, `x`, `:`, `number`, `=`, `5`, `;`

3. Parser (Syntax Analysis) - This stage takes the tokens produced by the lexer and arranges them into a tree-like structure called the Abstract Syntax Tree (AST), which represents the syntactic structure of the code.

Eg:
```ts
let x: number = 5;
```
AST:
```
VariableStatement
 └─ VariableDeclaration
     ├─ Identifier: x
     ├─ TypeAnnotation: number
     └─ NumericLiteral: 5
```

4. Binder - this binds the token and creates the symbol table.
Eg:
```ts
let x: number = 5;
```
Bound Symbols:
```
x: number
```

5. checker: The checker is responsible for performing type checking. It verifies that the types of expressions and variables are consistent with their declarations and usage throughout the code.

Eg:
```ts
let x: number = 5;
x = "hello"; // Type error
```
Type Checking Error:
```
Type 'string' is not assignable to type 'number'.
```

6. transformer: jo hamara purana + naya code hain, yeh transformer inn dono ko transform karta hain `best compatible code` main taki jo hamara JS code hain woh har environment main sahi se chal sake

eg:
```ts
let x: number = 5;
```
Transformed Code:
```js
let x = 5;
```

7. Emitter: The emitter is responsible for generating the final JavaScript code from the transformed AST. This is the last step in the compilation process, producing code that can be executed in any JavaScript environment.

Eg:
```ts
let x: number = 5;
```
Emitted JavaScript Code:
```js
let x = 5;
```



at first we'll create a TS file and for that we write as ::
npm init -y
npm install typescript --save-dev
npm i @types/node --save-dev
npm i ts-node --save-dev


now finally , we'll need to create a file which is TS configuration file:
npx tsc -init


just go to package.json and update the "main" field to point to your TypeScript file, for example:
```json
"main": "script.ts"
```


then run ```npx nodemon```

//========================================================

// type inference and annotation

// Inference: khud type decide kar leta hain based on assigned value
let y = 20; // y is inferred to be of type number
// y = "hello" // not allowed because y is inferred to be of type number

// Annotation: explicitly type declare kar deta hain
let z: string = "hello";
// z = 25 // not allowed because z is explicitly declared as string



Primitive data types in TypeScript include:
- `number`: represents numeric values
- `string`: represents textual data
- `boolean`: represents true/false values
- `null`: represents the absence of a value
- `undefined`: represents an uninitialized value
- `symbol`: represents a unique and immutable value
- `bigint`: represents large integers beyond the safe integer limit of `number`

Eg: 
```ts
let num: number = 42;
let str: string = "hello";
let bool: boolean = true;
let n: null = null;
let u: undefined = undefined;
let sym: symbol = Symbol("unique");
let big: bigint = 9007199254740991n;
``` 



let arr: number[] = [1, 2, 3]; // array of numbers
let strArr: string[] = ["a", "b", "c"]; // array of strings

let boolArr: boolean[] = [true, false, true]; // array of booleans


let mixedArr: (number | string)[] = [1, "a", 2, "b"]; // array of numbers and strings

let arr2: Array<number> = [4, 5, 6]; // another way to declare an array of numbers

let mixedArr2: Array<number | string> = [1, "a", 2, "b"]; // another way to declare an array of numbers and strings

let arr3: [number, string] = [1, "a"]; // tuple with a number and a string

let arr4: [string, boolean, number] = ["hello", true, 42]; // tuple with a string, boolean, and number


// tuple 

let tupleExample: [number, string, boolean] = [1, "hello", true]; // tuple with a number, string, and boolean

//enum
enum Color {
    Red,
    Green,
    Blue
}

let c: Color = Color.Green; // using the enum value



// any vs unknown vs never

let anyVar: any = 10;
anyVar = "hello"; // allowed because anyVar is of type any

let unknownVar: unknown = 20;
unknownVar = "world"; // allowed because unknownVar is of type unknown

// let neverVar: never; // never type cannot have any value assigned to it

console.log(anyVar)
console.log(typeof anyVar)
console.log(unknownVar)
console.log(typeof unknownVar)


// union 

let unionVar: number | string | null = 10; // can be either number or string
unionVar = "kiki"; // allowed because unionVar can be a string
console.log(unionVar)
console.log(typeof unionVar)

unionVar = 42; // allowed because unionVar can also be a number
console.log(unionVar)
console.log(typeof unionVar)

unionVar = null; // allowed because unionVar can also be null
console.log(unionVar)

console.log(typeof unionVar)

