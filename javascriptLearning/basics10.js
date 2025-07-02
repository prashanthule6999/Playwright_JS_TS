// Inheritance

const { Person } = require('./basics8');

class Pet extends Person {

    /*  get location() { // property getter method highly suggested
          return 'Mumbai';
      }
    */

    constructor(firstName, lastName) {
        super(firstName, lastName);
    }

}

const obj = new Pet('Rohan', 'Hule');
obj.fullName();
console.log(obj.location);
