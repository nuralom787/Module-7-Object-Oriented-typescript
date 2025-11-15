//! Inheritance Property.


// Parent Class.

class Parent {
    name: string;
    age: number;
    address: string;
    constructor(name: string, age: number, address: string) {
        this.name = name;
        this.age = age;
        this.address = address;
    }

    getSleep(numbersOfHours: number) {
        console.log(`${this.name} dina ${numbersOfHours} ghonta ghumai`);
    }
}



class Student extends Parent { };

const Student1 = new Student("Mr. Fakibaz", 18, "Dhaka");

console.log(Student1.getSleep(10));


class Teacher extends Parent {
    designation: string;
    constructor(name: string, age: number, address: string, designation: string) {

        // This Super Means Parent Class Constructor.
        super(name, age, address);

        this.designation = designation
    }
};


const Teacher1 = new Teacher("MR. NUR", 22, "Barishal", "ICT Teacher");

// Teacher1.takeClass(5);