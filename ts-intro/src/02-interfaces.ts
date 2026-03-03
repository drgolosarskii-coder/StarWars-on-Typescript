interface Adress {
    city: string;
    street: string;
    building: number
}

interface Person {
    readonly id: number,
    firstName: string,
    lastName: string,
    address: Adress,
    fullName: (greeting: string) => string
}

const bob: Person = {
    id: 1,
    firstName: `Bob`,
    lastName: 'Smith',
    address:{
        city: 'New York',
        street: 'Main Street',
        building: 123
    },
    fullName: function (greet: string){
        return `${greet} ${this.firstName} ${this.lastName}`;
    }
}

console.log(bob.fullName('Mr.'));
console.log(bob.id);
//bob.id = 10;

const jane = {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    address:{
        city: 'New York',
        street: 'Main Street',
        building: 9
    },
    fullName: function (greeting: string){
        return `${greeting} ${this.firstName} ${this.lastName}`;
    }
}

console.log(jane.fullName('Ms.'));
jane.id = 20;
const jane1 = jane as Person;
console.log(jane1);
jane.id = 2;
console.log(jane1);
const jane2 = {...jane} as Person;
jane.id = 20;
console.log(jane2);
console.log(jane);
console.log(jane1);