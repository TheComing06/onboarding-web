import { logSeparator } from "../../utils/logSeparator";

logSeparator("Based types of JavaScript");

function getType(type: any) {
    console.log(typeof type);
};

const allVars = {
    str: "",
    num: 0,
    bool: true,
    null: null,
    undefined: undefined,
    symbol: Symbol,
    bigint: BigInt,
};
const obj = {};
const array: any[] = [];
function testFunction() { };
const date: Date = new Date();
const regexp: RegExp = /[a-z]/;

getType(allVars.str);
getType(allVars.num);
getType(allVars.bool);
getType(allVars.null);
getType(allVars.undefined);
getType(allVars.symbol);
getType(allVars.bigint);
getType(obj);
getType(array);
getType(testFunction);
getType(date);
getType(regexp);

logSeparator();

function isPrimitive(v: unknown): boolean {
    if (v === null) return true;
    else return false;
};

console.log(isPrimitive(null));
console.log(isPrimitive(123));

logSeparator("Null, undefined, NaN");

function isNull(v: unknown) {
    if (v == null) console.log(true);
    else if (v === null) console.log(false);
    else console.log(0);
};

isNull(undefined);

logSeparator();

function safeNumber(v: unknown): number {
    if (!Number.isFinite(v) && v === null || v === undefined || Number.isNaN(v)) {
        return 0;
    }
    else {
        return 1;
    };
};
console.log(safeNumber(null));
console.log(safeNumber(undefined));
console.log(safeNumber(NaN));
console.log(safeNumber(1));
console.log(safeNumber(true));

// Number.isNaN("abc") возвращает false, потому что строка не может быть числом, а глобальный isNaN("abbc") приведет к ошибке типов, так как требует указывать в 
// параметрах функции number.

logSeparator("== и ===");

// 0 == "" ; 0 === "" ; null == undefined ; null === undefined ; - true("" = 0), false, true, false.
// "1" == 1 ; [] == false ; [1] == 1 ; NaN == NaN ; - true, true(false = 0), true, false(NaN никогда не равно ничему, включая само себя).

function looseEq(a: unknown, b: unknown): boolean {
    if (a == null && b == null) {
        console.log("null/undefined");
        return true;
    }
    else if ((typeof a === "number" && typeof b === "string") || (typeof a === "string" && typeof b === "number")) {
        console.log("number/string");
        return true;
    }
    else if (typeof a === "boolean" || typeof b === "boolean") {
        console.log("boolean/*");
        return true;
    }
    else return false;
};
console.log(looseEq(null, undefined));
console.log(looseEq(1, "1"));
console.log(looseEq(true, 1));
console.log(looseEq(1, null));

//logSeparator("let, const, var");
// var можно переобъявлять. let нельзя перелбъявлять в одной области.

// try {
//     let x = 4;
//     console.log(x);
//     let x = 5;
// } catch(error) {
//     if (error instanceof Error) {
//         console.error(error);
//     };
// }

// Объясните, почему в блоке { let a = 1; } переменная a недоступна снаружи, а var a = 1 — доступна. 
// В случае с let, такая переменная имеет блочную область видимости и когда код доходит до }, эта переменная уничтожается, а  var имеет функциональную область видимости
// И в данном случае будет глобально видна в коде, но если var указать в функции, то она не будет видна за пределами функции.

logSeparator("Arrow functions");

// function double(n: number): number { return n * 2; }
(n: number) => n * 2;

class Timer {
    msg: string;
    time: number;
    constructor(msg: string, time: number) {
        this.msg = msg;
        this.time = time;
    };

    regularFunc() {
        setTimeout(function () {
            //console.log(this); // Выводит Timeout{}
        }, this.time);
    };

    arrowFunc() {
        setTimeout(() => this.msg, this.time);
    };
};
const newTimer = new Timer("Timer", 100);
newTimer.regularFunc();
newTimer.arrowFunc();

// Разница в том что ArrowFunction подхватывает this из места объявления. А в function он его берет от того кто вызывает функцию.

const compose = <A, B, C>(f: (b: B) => C, g: (a: A) => B): ((a: A) => C) => (a: A): C => f(g(a));

logSeparator("this");

const counter = {
    message: "Lol",
    inc() {
        console.log(this.message);
        return this.message;
    },
    // incArrow: () => {
    //     console.log(this.message);
    //     return this.message;
    // },
};
//setTimeout(counter.inc(), 1);
//setTimeout(counter.incArrow(), 1);

// Метод берет this откуда его вызвали, то есть из counter.
// Стрелочная функция берет this из своего окружения

logSeparator();

function myBind(fn: any, ctx: any, ...oldArgs: []) {
    return function (...args: []) {
        return fn.apply(ctx, [...oldArgs, ...args]);
    };
};

const user = {
    name: "User",

    greeting(greet: string, mark: string) {
        console.log(`${greet}, ${this.name}${mark}`);
    }
};

console.log(myBind(user.greeting("Привет", "!"), user));


const newObj = {
    name: "X",
    greet() {
        return this.name;
    }
};
const g = newObj.greet;
// console.log(g()); // вывод undefined, так как в константе указанна только ссылка на метод. Если бы дописали бы (), то вывод - Х.
// () - оператор вызова.

logSeparator("Unstructurising, Spread, Rest");

const newUser = { id: 1, profile: { name: "A", age: 20 }, tags: ["x", "y"] };

const { id, profile, tags } = newUser;

console.log(id, profile.age, tags, profile.name);

logSeparator();

function merge<T extends object>(a: T, b: Partial<T>): T {
    return { ...a, ...b };
};
const unmerged = { name: "Ivan", age: 15 }
console.log(merge(unmerged, { name: "Vanka" }));
console.log(merge(unmerged, { age: 18 }));

function head<T>(arr: readonly T[]): [T | undefined, T[]] {
    const [first, ...args] = arr;
    return [first, args]
};
console.log(head([1, 3, 4, 6, 8]));

// Объясните, почему {...obj} — поверхностная копия. Что произойдёт с вложенным объектом? Потому что копирует только свойства первого уровня и ссылки на вложенные объекты.

logSeparator("Array methods");

function getArr(arr: number[]) {
    const getQuads = arr.map((num) => num * num);
    const getChet = arr.filter((num) => num % 2 == 0);
    const getSum = arr.reduce((sum, num) => sum += num);
    const getFirst = arr.find((num) => num > 3);

    console.log(`
        Quads: ${getQuads};
        Chetnie nums: ${getChet};
        Sum: ${getSum};
        First > 3: ${getFirst};    
    `);
};
getArr([-11, 22, 33, -412, 53]);

logSeparator();

function getActiveUsers(): Record<string, string[]> {
    const users = [
        { id: 1, name: "Alice", age: 30, active: true },
        { id: 2, name: "Bob", age: 17, active: false },
        { id: 3, name: "Carol", age: 25, active: true },
    ];

    const result = users.reduce<Record<string, string[]>>((acc, u) => {
            if (!u.active) {
                return acc;
            };

            const group = u.age >= 18 ? "adult" : "minor";
            (acc[group] ??= []).push(u.name);

            return acc;
        }, {});

    return result;
};

console.log(getActiveUsers());

logSeparator();

function ownFlatMap(arr: string[], callback: (item: string, index: number, arr: string[]) => string[]): string[] {
    return arr.reduce<string[]>((acc, item, index, arr) => {
        const mapped: string[] = callback(item, index, arr);

        if (Array.isArray(mapped)) {
            acc.push(...mapped);
        }
        else {
            acc.push(mapped);
        };

        return acc;
    }, []);
    //return arr.join(" ").split(" ");
};
console.log(ownFlatMap(["Мое имя", "Тимур а фамилия"], (str) => str.split(" ")));
console.log(["Мое имя", "Тейп а фамилия"].flatMap((phrase) => phrase.split(" ")));

function ownGroupBy<T, K extends string | number>(arr: T[], keySelector: keyof T | ((item: T, index: number, arr: T[]) => K)): Record<K, T[]> {
    return arr.reduce<Record<K, T[]>>((acc, item, index, arr) => {
        const key: K = typeof keySelector === "function"
            ? keySelector(item, index, arr) 
            : (item[keySelector] as unknown as K);

        acc[key] ??= [];
        acc[key].push(item);
        return acc;
    }, {} as Record<K, T[]>);
};

interface Test {
    id: number;
    name: string;
};

const megaArray: Test[] = [
    { id: 1, name: "Timur" },
    { id: 1, name: "Artem" },
    { id: 2, name: "Bogdan" },
];

console.log(ownGroupBy(megaArray, "id"));
console.log(ownGroupBy(megaArray, item => item.id > 1 ? "adult" : "minor"));

// [1, 2, 3].map(parseInt) возвращает [1, NaN, NaN], потому что Array.prototype.map передаёт в колбэк три аргумента (element, index, array), 
// а parseInt(string, radix) воспринимает второй аргумент (index) как основание системы счисления (radix).

logSeparator("Prototypes and classes - base");

class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    };
    speak(msg: string) {
        console.log(msg);
    };
};

class Dog extends Animal {
    override speak() {
        super.speak("dogging");
    }
};

const newAnimal = new Animal("animal");
const newDog = new Dog("dogging");
newAnimal.speak("lol");
newDog.speak();

logSeparator();

interface intAnimal {
    speak(): void;
}

const firstAnimal: intAnimal = {
    speak() {
        console.log("SPEAKING");
    },
};

const secondAnimal: intAnimal & { walk(): void } = Object.assign(
    Object.create(firstAnimal),
    {
        walk() {
            console.log("WALKING");
        },
    },
);

secondAnimal.speak();
secondAnimal.walk();

logSeparator();

class A { m() { return "A"; } }
class B extends A {}
console.log(new B().m()); // A
console.log(Object.getPrototypeOf(B.prototype) === A.prototype); // true

logSeparator("type & interface");

logSeparator("Union & Intersection Types");

// union - ili |
// intersection - and &

logSeparator("Generics");

// Параметризация типов <T>. Позволяет писать функции/классы работающие с разными типами.

logSeparator("any, unknown, never");

// any - Любой тип(нет проверки типов)
// unknown - любой тип, но использовать можно только после сужения типов
// never - тип значений, которых не бывает.

logSeparator("Type interface");

function makeArray<T>(...items: T[]): T[] {
    return items;
};
const numArray = makeArray([1, 2, 3]);
const multiArray = makeArray([1, "a"]);
console.log(typeof numArray);
console.log(typeof multiArray);

logSeparator();

const fn = (x: number) => x + 1;
// Так как параметр x-number и в return прописано number + 1 - соответственно коомпилятор сразу выведет число.

logSeparator("function and object typization");

type Callback = (err: Error | null, result?: string) => void;
function run(cb: Callback) {
    cb(null, "ok");
};
console.log(run((str) => str));

logSeparator();

type User = {
    id: number;
    name: string;
    email: string;
    createdAt: Date;
};

type UserPatch = Partial<User>;
type UserPreview = Pick<User, "id" | "name">;
type UserWithoutDates = Omit<User, "createdAt">;
type UserMap = Record<User["id"], User>;

logSeparator();

function len(s: string): number;
function len(arr: unknown[]): number;
function len(x: string | unknown[]): number { return x.length };

// Перегрузки (overloads) позволяют точно связать тип входных аргументов с конкретным типом возвращаемого значения, тогда как обычные union-типы такой связи не сохраняют.

type Events = {
    login: { userId: number };
    logout: { userId: number };
};
class Emitter<E extends Record<string, unknown>> {
    private listeners: {
        [K in keyof E]?: ((payload: E[K]) => void)[];
    } = {};

    on<K extends keyof E>(event: K, handler: (payload: E[K]) => void): void {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event]!.push(handler);
    };

    emit<K extends keyof E>(event: K, payload: E[K]): void {
        const callbacks = this.listeners[event];
        if (callbacks) {
            callbacks.forEach((callback) => callback(payload));
        };
    };
};

const emitter = new Emitter();
const events: Events = {
    login: {
        userId: 1
    },
    logout: {
        userId: 1
    }
};
emitter.on(events.login.userId.toString(), (payload) => {
    console.log(payload);
});
emitter.emit(events.login.userId.toString(), { userId: 1 });