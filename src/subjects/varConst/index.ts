function logSeparator(text: string = "") {
    const green = "\x1b[32m";
    const resetColor = "\x1b[0m";
    return console.log(`\n${green}${text}${resetColor}`);
}

logSeparator("Data types");

const obj = {
    num: 1, 
    str: "string", 
    bool: true,
    null: null,
    undefined: undefined,
    symbol: Symbol('sym'),
    bigint: BigInt(1),
};

console.log(typeof obj.num);
console.log(typeof obj.str);
console.log(typeof obj.bool);
console.log(typeof obj.null);
console.log(typeof obj.undefined);
console.log(typeof obj.symbol);
console.log(typeof obj.bigint);

logSeparator();

function parse(input: unknown) {
    if(typeof input === "string") {
        console.log(input.length);
    }
    else {
        console.log(0);
    };
};
parse("str");
parse(1);

logSeparator("Conditions and cycles");

function fizzbuzz(n: number): string[] {
    let array: string[] = [];
    for(let i = 1; i <= n; i++) {
        array.push(`${i}`);
    };
    for(let i = 0; i < array.length; i++) {
        if(parseInt(array[i]!, 10) % 15 == 0) {
            console.log("FizzBuzz");
        }
        else if(parseInt(array[i]!, 10) % 5 == 0 ) {
            console.log("Buzz");
        }
        else if(parseInt(array[i]!, 10) % 3 == 0) {
            console.log("Fizz");
        }
        else {
            console.log(array[i]);
        };
    };
    return array;
};
fizzbuzz(15);

logSeparator();

function getDayType(day: number): string { 
    switch(day) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:  
            return "weekday";
        case 6:
        case 7: 
            return "weekend";
        default:
            return "invalid";
    };
};
console.log(getDayType(1));
console.log(getDayType(3));
console.log(getDayType(6));
console.log(getDayType(7));
console.log(getDayType(10));

logSeparator();

function getEvensNums() {
    const array = [1, 2, 3, 4, 5, 6];
    let result = 0;
    
    for(const num of array) {
        if(num % 2 == 0) {
            result += num;
        }
    }

    console.log(result);

    const reduceResult = array.reduce((total, num) => total + num, 0);
    console.log(reduceResult);
};
getEvensNums();

logSeparator("Functions and options");

function greet(name: string, greeting: string = "Привет"): string {
    return `${greeting}, ${name}!`;
};
console.log(greet("NAME", "HELLO"));
console.log(greet("NewNAme"));

logSeparator();

function sum(...nums: number[]): number {
    let result = 0;
    for(const num of nums) {
        result += num;
    };
    return result;
};
console.log(sum(1, 2, 3, 4, 5));

logSeparator();

function applyTwice<T>(fn: (x: T) => T, value: T): T {
    return fn(fn(value));
};

const inc = (n: number) => n + 1;
console.log(applyTwice(inc, 5));

logSeparator();

/* Стрелочная функция - это краткая форма написания функции. В контексте this, если передавать this в обычной функции, 
то она будет видима в зависимости от того как она была вызвана. Например если вызвать как метод объекта, то this это объект, а если вызвать отдельно, 
то this будет undefined. Но у стрелочной функции this - берется из той области видимости в которой была написана и this не сбрасыватеся после вызова apply, call или bind.
*/
// Пример стрелочной функции c использованием this
class testClass {
    nums: number[];
    constructor(nums: number[]) {
        this.nums = nums;
    }
    testFunc() {
        this.nums.forEach((num) => { // Стрелочная функция
            console.log(this.nums, num); // this берется из testFunc
        });
    };
};

logSeparator("Scope");

function makeCounter(num = 0): () => number {
    let count = num;
    return function(): number {
        return count += 1;
    };
};
const counter = makeCounter();
console.log(counter());
console.log(counter());

logSeparator();

// // Выводит 3,3,3
// for(var i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 0);
// };
// // Выводит 0,1,2
// for(let i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 0);
// };

// logSeparator();
// 
// function createGreeter(greeting: string) {
//     const func = (name: string) => String;
//     console.log(greeting);
//     return func;
// };
// console.log(createGreeter("Hello"));

logSeparator("Array and objects");

const users = [
    { id: 1, name: "Alice", age: 30 },
    { id: 2, name: "Bob", age: 17 },
    { id: 3, name: "Carol", age: 25 },
];

for(const user of users) {
    if(user.age >= 18) {
        console.log(user.name);
    };
};

logSeparator();

function groupBy<T, K extends string | number>(arr: T[], keyFn: (item: T) => K): Record<K, T[]> {
    const result = {} as Record<K, T[]>;

    for(const item of arr) {
        const key = keyFn(item);
        (result[key] ??= []).push(item);
    };

    return result;
};
console.log(groupBy(users, u => (u.age >= 18 ? "adult" : "minor")));

logSeparator();

function deepClone<T>(obj: T): T {
    // Базовый случай
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item)) as unknown as T;
    };

    const copy = {} as T;
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            (copy as any)[key] = deepClone((obj as any)[key]);
        };
    };
    return copy;
};
const original = {
    name: "test",
    age: 15,
    address: { city: "KerazCity", zip: 101010 },
    tags: ["a", "b"],
};
const clone = deepClone(original);
console.log(original);
clone.address.city = "NewCity";
console.log(original);

logSeparator("Work with strings");

function capitalize(str: string): string {
    const array: string[] = str.split("");
    array[0]?.toUpperCase();
    const result = array.reduce((total, char) => total + char, "");
    return result;
};
console.log(capitalize("test"));
