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
    array[0] = array[0]?.toUpperCase() ?? "";
    const result = array.reduce((total, char) => total + char, "");
    return result;
};
console.log(capitalize("test"));

logSeparator();

function isPalindrome(str: string): boolean {
    const array: string[] = str.split("");
    let countSame = 0;
    
    for(let i = 0; i < array.length; i++) {
        array[i] = array[i]?.toLowerCase() ?? "";
    };

    for(let i = 0; i < array.length; i++) {
        if(array[i] !== array[array.length - (i+1)]) {
            break;
        }
        else {
            countSame += 1;
        };
    };

    if(countSame === array.length) {
        return true;
    }
    else{
        return false;
    };
};
console.log(isPalindrome("Rer"));

logSeparator();

function countWords(str: string): Record<string, number> {
    let result: Record<string, number> = {countOfWords: 0};
    let count = 0;
    const array: string[] = str.split(" ");
    console.log(array);

    for(let i = 0; i < array.length; i++) {
        if (/[0-9]/.test(array[i] ?? "")) {
            continue;
        }
        else if(/[!@#$%^&*?,]/.test(array[i] ?? "")) {
            if(/[а-я]/.test(array[i] ?? "")) {
                result = {countOfWords: count += 1};
                console.log(`Adding ${array[i]}`);
            }
        }
        else {
            result = {countOfWords: count += 1};
            console.log(`Adding ${array[i]}`);
        };
    };

    return result;
};
console.log(countWords("Привет, из НСК ?! Оди1321 0123"));

logSeparator();

function template(str: string, vars: Record<string, string | number>) {
    if(!vars[str]) {
        return;
    }
    return vars[str];
};
console.log(template("namee", { name: "myname" }));
console.log(template("name", { name: "myname" }));

logSeparator("Error Handling");

function safeDivide(a: number, b:number): number {
    try {
        if (b === 0) {
            throw new Error("Divizion by zero");
        };
        return a;
    } catch(error) {
        if (error instanceof Error) {
            console.error(`${error}`);
        }
        return 0;
    };
};
console.log(safeDivide(1, 0));
console.log(safeDivide(1, 1));

logSeparator();

class ValidationError extends Error {
    field: string;
    constructor(field: string) {
        super(field);
        this.field = field;
    };
    
    validate() {
        try {
            if (this.field === "") {
                throw new Error("Field is null");
            }
            return this.field;
        } catch(error) {
            if (error instanceof Error) {
                console.error(error.message);
            };
        };
    };
};
const validationError = new ValidationError("123");
console.log(validationError.validate());

logSeparator();

function safeJsonParse<T>(str: string): T | null {
    try {
        if (!/[:]/.test(str)) {
            throw new Error("string has uncorrect style");
        }
        const result = JSON.parse(str);

        return result;  
    } catch(error) {
        if (error instanceof Error) {
            console.error(error.message);
        };
        return null;
    };
};
console.log(safeJsonParse(`{"name": "My Name"}`));

// throw new Error - Это метод исключения ошибки для try/catch. 
// return { ok: false, error: ... } - возвращает не ошибку, а объект с флагом неудачи и ошибкой

logSeparator("Immutability and mutability");

const state = { count: 0, tags: ["a"] };

function increment(state: any) {
    const newState = { ...state, tags: ["b"] };
    return newState;
};
console.log(increment(state));

function addTag(state: any, tag: any) {
    const newState = { ...state, tags: tag};
    return newState;
};
console.log(addTag(state, ["ac"]));

logSeparator();

function updateAt<T>(arr: readonly T[], index: number, value: T): T[] {
    const newArray: T[] = [ ...arr, value ];
    console.log(`newArray: ${newArray}`);

    newArray[index] = value;

    return newArray;
};
console.log(updateAt([1, 2, 3, 4], 0, 5));

logSeparator();

// const arr = [1,2]; arr.push(3); - допустимо, потому что это просто объявление массива с последующим добавлением нового элемента, а чтобы запретить мутацию, 
// нужно объявить тип массива readonly type[] или эквивалентно ReadonlyArray<Type>.

type Cart = {
    items: {
        id: number;
        qty: number;
    }[]
};
const cart: Cart = {
    items: [
        { id: 1, qty: 20 },
        { id: 2, qty: 10 },
        { id: 2, qty: 10 },
    ]
};

function addItem(cart: Cart, itemId: number, quantity: number): Cart {
    return {
        ...cart,
        items: [...cart.items, { id: itemId, qty: quantity }],
    };
};
console.log(addItem(cart, 12, 100));

function removeItem(cart: Cart, itemId: number): Cart {
    return{
        ...cart,
        items: cart.items.filter(item => item.id !== itemId),
    };
};
console.log(removeItem(cart, 2));

function updateQty(cart: Cart, itemId: number, quantity: number): Cart {
    return {
        ...cart,
        items: cart.items.map(item => 
            item.id === itemId ? { ...item, qty: quantity }: item
        ),
    };
};
console.log(updateQty(cart, 1, 1000));