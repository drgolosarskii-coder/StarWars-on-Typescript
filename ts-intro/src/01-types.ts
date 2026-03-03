let isLoading: boolean;
isLoading = true;
//isLoading = 42;
let num = 42;
//num = 'Hello';
console.log(num);

// ***** Arrays
const primes1: number [] = [2, 3, 5, 7];
const primes2: Array <number> = [2, 13, 25, 67];
primes2.push(19);
//primes2.push('eryerh')
primes2.forEach(i => console.log(i))

// ***** Tuples - строгий тип массива - кортеж
const john: [string, string, number] = ['Vasya', 'Kukushkin', 23];
console.log(john);

// ***** any
let a: any = 100500;
a = 'Hello';
a = true;

// ***** function
function greeting(name: string): void {
    let res = `Hello ${name}`;
    console.log(res);
    //return res;
}
greeting('Peter');
//greeting(0);

// ***** type - alias
type Login = string;
let nickname: Login = 'admin';
type ID = string | number;
let id: ID = 4566789;
let id2: ID = 'wrehgwrhwrjh@gmail.com';
const arr1: ID[] = [1, 2, 3, 4, 5, 'ahah', 'hehehe', `tytyty`];
const arr2: Array<number | string> = [1, 'two', 4, 'three', 'four'];

type User = {
    email: string,
    password: string,
    birthday?: Date
    [key: string]: string | Date | number | undefined
}

const peter: User = {
    email: 'peter2022@gmail.com',
    password: '1234',
    birthday: new Date('2022-05-01'),
    hobby: 'chess'
}

const mary: User = {
    email: 'mariiiiiya@gmail.com',
    password: '4321',
    zip: 12345
}

type Area = {
    width: number,
    depth: number,
    area: () => number
}

type Height = {
    height: number
}
type Wardrobe = Area & Height;

const wardrobe: Wardrobe = {
    width: 10,
    depth: 10,
    height: 20,
    area: function () {
        return this.width * this.depth;
    }
}
console.log(wardrobe.area());