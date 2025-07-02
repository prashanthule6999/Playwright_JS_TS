// object is collection of properties
let person = {
    firstName: 'Prashant',
    lastName: 'Hule',
    fullName: function () {
        console.log(this.firstName + this.lastName);
    }
}
console.log(person.fullName());
console.log(person.firstName);
console.log(person['firstName']);
person['firstName'] = 'Roshan';
console.log(person['firstName']);
person['age'] = 31;
console.log(person);
console.log(typeof (person['age']));
delete person.lastName;
console.log(person);
console.log('age' in person); // check presence of property in object
console.log('lastName' in person);
for (let key in person) {
    console.log(person[key]);
}