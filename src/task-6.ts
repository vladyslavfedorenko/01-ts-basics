function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

const numberElement = getFirstElement<number>([1, 2, 3]);
console.log(`Number Element: ${numberElement}`);
const stringElement = getFirstElement<string>(["a", "b", "c"]);
console.log(`String Element: ${stringElement}`);
const booleanElement = getFirstElement<boolean>([true, false, true]);
console.log(`Boolean Element: ${booleanElement}`);
