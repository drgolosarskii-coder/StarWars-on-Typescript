var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var arr11 = [2, 3, 5, 7];
var arr22 = ['one', 'two', 'three', 'four', 'five', 'six'];
// function reversArray(arr: number[]): number[]{
//     return [...arr].reverse();
// }
function reversArray(arr) {
    return __spreadArray([], arr, true).reverse();
}
console.log(reversArray(arr11));
console.log(reversArray(arr22));
