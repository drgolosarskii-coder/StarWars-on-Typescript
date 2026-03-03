var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var bob = {
    id: 1,
    firstName: "Bob",
    lastName: 'Smith',
    address: {
        city: 'New York',
        street: 'Main Street',
        building: 123
    },
    fullName: function (greet) {
        return "".concat(greet, " ").concat(this.firstName, " ").concat(this.lastName);
    }
};
console.log(bob.fullName('Mr.'));
console.log(bob.id);
//bob.id = 10;
var jane = {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    address: {
        city: 'New York',
        street: 'Main Street',
        building: 9
    },
    fullName: function (greeting) {
        return "".concat(greeting, " ").concat(this.firstName, " ").concat(this.lastName);
    }
};
console.log(jane.fullName('Ms.'));
jane.id = 20;
var jane1 = jane;
console.log(jane1);
jane.id = 2;
console.log(jane1);
var jane2 = __assign({}, jane);
jane.id = 20;
console.log(jane2);
console.log(jane);
console.log(jane1);
