export function logSeparator(text: string = "") {
    const green = "\x1b[32m";
    const resetColor = "\x1b[0m";
    return console.log(`\n${green}${text}${resetColor}`);
};