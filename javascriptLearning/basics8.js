class Person {
    age = 25;
    // locatin = 'Navi Mumbai';
    get location() { // property getter method highly suggested
        return 'Navi Mumbai';
    }

    constructor(firstName, lastName) {  //constructor
        console.log('constructor initialize by default when object of the class is created');
        this.firstName = firstName;
        this.lastName = lastName;
    }

    fullName() { //method
        console.log(this.firstName + " " + this.lastName);
    }
}

/*let obj = new Person('Prashant', 'Hule');
console.log(obj.age);
console.log(obj.location);
obj.fullName();*/

module.exports = { Person };
