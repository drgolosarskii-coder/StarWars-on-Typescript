const arr11 = [2,3,5,7];
const arr22 = ['one', 'two', 'three', 'four', 'five', 'six'];

// function reversArray(arr: number[]): number[]{
//     return [...arr].reverse();
// }

function reversArray<T>(arr: T[]): T[]{
    return [...arr].reverse();
}

console.log(reversArray<number>(arr11));
console.log(reversArray<string>(arr22));