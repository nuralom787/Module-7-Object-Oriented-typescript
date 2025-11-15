// ! OOP : Instance Of Type Guard. / Type Narrowing.


class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    getSleep(numOfHour: number) {
        console.log(`${this.name} doinik ${numOfHour} ghonta Ghumai.`);
    }

};


class Student extends Person {
    constructor(name: string) {
        super(name)
    }

    doStudy(numOfHour: number) {
        console.log(`${this.name} doinik ${numOfHour} ghonta Study kore.`);
    }
};


class Teacher extends Person {
    constructor(name: string) {
        super(name)
    }

    getClass(numOfHour: number) {
        console.log(`${this.name} doinik ${numOfHour} ghonta Take Class.`);
    }
};



const isStudent = (user: Person) => {
    return user instanceof Student;
}


const isTeacher = (user: Person) => {
    return user instanceof Teacher;
}



const getUserInfo = (user: Person) => {
    if (isStudent(user)) {
        user.doStudy(10);
    }
    else if (isTeacher(user)) {
        user.getClass(6);
    }
    else {
        user.getSleep(10);
    }
};

const student1 = new Student("mr. student");
const teacher1 = new Teacher("mr. teacher");
const person1 = new Person("mr. person");

getUserInfo(person1);



// Function Guard for Smart Developer.


// const isStudent = (user:Person) => {
//     return user instanceof Student;
// }

