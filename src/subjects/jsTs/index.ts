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
function testFunction() {};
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

type A = {};
type B = {};
type C = {};

((b: B) => b as C, ) => ;
