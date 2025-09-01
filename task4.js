class BankAccount {
  static counter = 1000; // hisob raqam generator

  constructor(ownerName) {
    this.ownerName = ownerName;
    this.accountNumber = BankAccount.counter++;
    this.balance = 0;
  }

  deposit(amount) {
    this.balance += amount;
    console.log(`${this.ownerName} hisobiga ${amount} qo'shildi.1`);
  }

  withdraw(amount) {
    if (this.balance < amount) {
      console.log(`${this.ownerName} hisobida mablag' yetarli emas!`);
    } else {
      this.balance -= amount;
      console.log(`${this.ownerName} hisobidan ${amount} yechildi.);`);
    }
  }

  showBalance() {
    console.log(`${this.ownerName} balans: ${this.balance}`);
  }
}

const user1 = new BankAccount("Ali");
const user2 = new BankAccount("Vali");

user1.deposit(500);
user1.withdraw(200);
user1.showBalance();

user2.deposit(1000);
user2.withdraw(1500);
user2.showBalance();
