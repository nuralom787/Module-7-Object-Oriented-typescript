// ! OOP : Static

// * Static Means if we need to hold data in just in one location/state then its work. or just simply to say its use only one memory location to hold or use any data.


class Counter {
    static count: number = 0;

    increment() {
        // return (this.count = this.count + 1); //! Before Using Static Type Access Method.
        return (Counter.count = Counter.count + 1); //! After Using Static Type Access Method.
    }

    decrement() {
        // return (this.count = this.count - 1); //! Before Using Static Type Access Method.
        return (Counter.count = Counter.count - 1); //! After Using Static Type Access Method.
    }
};


const instance1 = new Counter()
console.log(instance1.increment());
console.log(instance1.increment());
console.log(instance1.increment());



const instance2 = new Counter();
console.log("For instance 2: ", instance2.increment());
console.log("For instance 2: ", instance2.increment());
console.log("For instance 2: ", instance2.increment());

const instance3 = new Counter();
console.log("For Instance 3: ", instance3.increment());
console.log("For Instance 3: ", instance3.increment());
console.log("For Instance 3: ", instance3.increment());
