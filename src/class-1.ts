// ! OOP Fundamentals Building Blocks : Class.


// Create Class.

// class Animal {
//     name: string;
//     species: string;
//     sound: string;
//     constructor(name: string, species: string, sound: string) {
//         this.name = name,
//             this.species = species,
//             this.sound = sound
//     }

//     makeSound() {
//         console.log(`The ${this.name} is Making Sound ${this.sound}`);
//     }
// };



// ! OOP Fundamentals Building Blocks : Parameters Property.


// Create Parameters Property.

class Animal {
    // name: string;
    // species: string;
    // sound: string;
    constructor(public name: string, public species: string, public sound: string) {
        // this.name = name,
        //     this.species = species,
        //     this.sound = sound
    }

    makeSound() {
        console.log(`The ${this.name} is Making Sound ${this.sound}`);
    }
};



const dog = new Animal("Tomi", "Dog", "Gau Gau");

const cat = new Animal("Miki", "Cat", "Mao Mao");


console.log(dog.name);
console.log(cat.name);
dog.makeSound();