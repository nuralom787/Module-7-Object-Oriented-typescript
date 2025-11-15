// ! OOP : Getter & Setter.


class BankAccount {
    public userId: number;
    public userName: string;
    // private balance: number; //! Privet Means Its only work under at this class 
    protected balance: number; //! Protected Means ist only there children's too.
    constructor(userId: number, userName: string, balance: number) {
        this.userId = userId;
        this.userName = userName;
        this.balance = balance;
    }

    // addBalance(balance: number) {
    //     this.balance = this.balance + balance;
    // };

    // This Means Setter. Set Kora
    set addBalance(balance: number) {
        this.balance = this.balance + balance;
    };

    // getBalance() {
    //     return this.balance;
    // };


    // Getter.
    get getBalance() {
        return this.balance;
    }

};


const nurAccount = new BankAccount(111, "NUR ALOM", 1000);
// nurAccount.addBalance(500);


// console.log(nurAccount.getBalance());
nurAccount.addBalance = 500
// console.log(nurAccount.addBalance = 500);
console.log(nurAccount);







