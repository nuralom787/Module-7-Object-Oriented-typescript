// ! OOP : Polymorphism | Bohurupi

// ? 4 Pillar Of OOP : 1) inheritance.  2) Polymorphism.   3) Abstraction.    4) Encapsulation.

// * if any ware any class methods or item just work different different behave its call  "Polymorphism".


class Person {
    getSleep() {
        console.log(`I am a normal happy Person.I sleep for 8 Hours`);
    }
};

class Student extends Person {
    getSleep() {
        console.log(`Iam a student. I sleep 7 hours. `);
    }
};


class NewLevelDev extends Person {
    getSleep() {
        console.log(`Iam a student. I sleep 5 hours. `);
    }
};


const getSleepingHours = (person: Person) => {
    person.getSleep();
};

const person1 = new Person();
const person2 = new Student();
const person3 = new NewLevelDev();

getSleepingHours(person2);

console.log(getSleepingHours);


class Shape {
    getArea(): number {
        return 0;
    }
};


class Circle extends Shape {

    radius: number;
    constructor(radius: number) {
        super()
        this.radius = radius
    }

    getArea(): number {
        return Math.PI * this.radius * this.radius;
    }
};




















