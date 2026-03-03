var isLoading;
isLoading = true;
//isLoading = 42;
var num = 42;
//num = 'Hello';
console.log(num);
// ***** Arrays
var primes1 = [2, 3, 5, 7];
var primes2 = [2, 13, 25, 67];
primes2.push(19);
//primes2.push('eryerh')
primes2.forEach(function (i) { return console.log(i); });
// ***** Tuples - строгий тип массива - кортеж
var john = ['Vasya', 'Kukushkin', 23];
console.log(john);
// ***** any
var a = 100500;
a = 'Hello';
a = true;
// ***** function
function greeting(name) {
    var res = "Hello ".concat(name);
    console.log(res);
    //return res;
}
greeting('Peter');
var nickname = 'admin';
var id = 4566789;
var id2 = 'wrehgwrhwrjh@gmail.com';
var arr1 = [1, 2, 3, 4, 5, 'ahah', 'hehehe', "tytyty"];
var arr2 = [1, 'two', 4, 'three', 'four'];
var peter = {
    email: 'peter2022@gmail.com',
    password: '1234',
    birthday: new Date('2022-05-01'),
    hobby: 'chess'
};
var mary = {
    email: 'mariiiiiya@gmail.com',
    password: '4321',
    zip: 12345
};
var wardrobe = {
    width: 10,
    depth: 10,
    height: 20,
    area: function () {
        return this.width * this.depth;
    }
};
console.log(wardrobe.area());
