// 1. Create a class Person with attributes name and age. Write a method to display this information.

class Person {
    constructor(
        public name: string,
        public age: number
    ) {}

    displayInfo(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

console.log("Question 1: ")
const person = new Person("Huỳnh Minh Thư", 20);
person.displayInfo();

// 2. Student extends Person with grade
class Student extends Person {
    constructor(
        name: string,
        age: number,
        public grade: number
    ) {
        super(name, age);
    }

    displayAllInfo(): void {
        console.log(
            `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
        );
    }
}

console.log("Question 2: ")
const student = new Student("Huỳnh Anh Thư", 15, 8.5);
student.displayAllInfo();

// 3. Car with brand, model, year
class Car {
    constructor(
        public brand: string,
        public model: string,
        public year: number
    ) {}

    showInfo(): void {
        console.log(
            `Brand: ${this.brand}, Model: ${this.model}, Year: ${this.year}`
        );
    }
}

console.log("Question 3: ")
const car = new Car("Toyota", "Camry", 2024);
car.showInfo();

// 4. Rectangle - area and perimeter
class Rectangle {
    constructor(
        public width: number,
        public height: number
    ) {}

    area(): number {
        return this.width * this.height;
    }

    perimeter(): number {
        return 2 * (this.width + this.height);
    }
}

const rectangle = new Rectangle(10, 5);

console.log("Question 4: ")
console.log("Area:", rectangle.area());
console.log("Perimeter:", rectangle.perimeter());

// 5. BankAccount - deposit and withdraw
class BankAccount {
    constructor(public balance: number = 0) {}
    deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Deposit amount must be greater than 0.");
            return;
        }
        this.balance += amount;
    }
    withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Withdraw amount must be greater than 0.");
            return;
        }
        if (amount > this.balance) {
            console.log("Insufficient balance.");
            return;
        }
        this.balance -= amount;
    }
}
const account = new BankAccount(1000);
account.deposit(500);
account.withdraw(200);
console.log("Question 5: ")
console.log("Balance:", account.balance);


 
// 6. Book with title, author, year
class Book {
    constructor(
        public title: string,
        public author: string,
        public year: number
    ) {}

    displayInfo(): void {
        console.log(
            `Title: ${this.title}, Author: ${this.author}, Year: ${this.year}`
        );
    }
}

const book = new Book(
    "One Piece",
    "Oda Eiichiro",
    1997
);
console.log("Question 6: ")
book.displayInfo();


 
// 7. User with private property and getter/setter
class User {
    constructor(private _name: string) {}

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        this._name = value;
    }
}

const user = new User("Thu");

console.log("User:", user.name);

user.name = "Joran";
console.log("Question 7: ")
console.log("Updated User:", user.name);


 
// 8. Product array and filter price > 100
class Product {
    constructor(
        public name: string,
        public price: number
    ) {}
}

const products: Product[] = [
    new Product("Keyboard", 80),
    new Product("Mouse", 120),
    new Product("Monitor", 250),
    new Product("USB Cable", 30)
];

const expensiveProducts = products.filter(
    product => product.price > 100
);

console.log("Question 8: ")
console.log("Products with price > 100:");

expensiveProducts.forEach(product => {
    console.log(`${product.name}: $${product.price}`);
});

// 9. Animal interface
interface Animal {
    name: string;
    sound(): void;
}

const dogAnimal: Animal = {
    name: "Buddy",

    sound(): void {
        console.log("Woof!");
    }
};
console.log("Question 9: ")
console.log(dogAnimal.name);
dogAnimal.sound();


 
// 10. Account with public, private and readonly fields
class Account {
    public owner: string;
    private balance: number;
    readonly accountNumber: string;
    constructor(
        owner: string,
        balance: number,
        accountNumber: string
    ) {
        this.owner = owner;
        this.balance = balance;
        this.accountNumber = accountNumber;
    }
    getBalance(): number {
        return this.balance;
    }
}
const account2 = new Account(
    "Huỳnh Minh Thư",
    2005,
    "ACC001"
);
console.log("Question 10: ")
console.log("Owner:", account2.owner);
console.log("Balance:", account2.getBalance());
console.log("Account Number:", account2.accountNumber);


 
// 11. Base Animal -> Dog and Cat
class AnimalBase {
    constructor(public name: string) {}
    move(): void {
        console.log(`${this.name} is moving.`);
    }
}
class Dog extends AnimalBase {
    bark(): void {
        console.log(`${this.name}: Woof!`);
    }
}
class Cat extends AnimalBase {
    meow(): void {
        console.log(`${this.name}: Meow!`);
    }
}
console.log("Question 11: ")
const dog = new Dog("Max");
const cat = new Cat("Milo");
dog.move();
dog.bark();
cat.move();
cat.meow();

// 12. Flyable and Swimmable interfaces
interface Flyable {
    fly(): void;
}
interface Swimmable {
    swim(): void;
}
class Bird implements Flyable {
    fly(): void {
        console.log("Bird is flying.");
    }
}
class Fish implements Swimmable {
    swim(): void {
        console.log("Fish is swimming.");
    }
}
const bird = new Bird();
const fish = new Fish();
console.log("Question 12: ")
bird.fly();
fish.swim();


// 13. Abstract Shape -> Square and Circle
abstract class Shape {
    abstract area(): number;
}
class Square extends Shape {
    constructor(private side: number) {
        super();
    }
    area(): number {
        return this.side * this.side;
    }
}
class Circle extends Shape {
    constructor(private radius: number) {
        super();
    }
    area(): number {
        return Math.PI * this.radius * this.radius;
    }
}
const square = new Square(5);
const circle = new Circle(3);
console.log("Question 13: ")
console.log("Square area:", square.area());
console.log("Circle area:", circle.area());


 
// 14. Employee -> Manager and DeveloperF
class Employee {
    constructor(
        public name: string,
        public salary: number
    ) {}
    work(): void {
        console.log(`${this.name} is working.`);
    }
}
class Manager extends Employee {
    manageTeam(): void {
        console.log(`${this.name} is managing the team.`);
    }
}
class Developer extends Employee {
    writeCode(): void {
        console.log(`${this.name} is writing code.`);
    }
}
const manager = new Manager("Alice", 3000);
const developer = new Developer("Bob", 2500);
console.log("Question 14: ")
manager.work();
manager.manageTeam();
developer.work();
developer.writeCode();


 
// 15. Library stores Book and User objects
class Library {
    private books: Book[] = [];
    private users: User[] = [];
    addBook(book: Book): void {
        this.books.push(book);
    }
    addUser(user: User): void {
        this.users.push(user);
    }
    displayInfo(): void {
        console.log("Books:");
        this.books.forEach(book => {
            book.displayInfo();
        });
        console.log("Users:");
        this.users.forEach(user => {
            console.log(user.name);
        });
    }
}
const library = new Library();
console.log("Question 15: ")
library.addBook(
    new Book("JavaScript Basics", "John", 2024)
);
library.addBook(
    new Book("TypeScript Guide", "Jane", 2025)
);
library.addUser(
    new User("Đình Anh")
);
library.addUser(
    new User("Nguyên Khánh")
);
library.displayInfo();


 
// 16. Generic Box
class Box<T> {
    constructor(private value: T) {}

    getValue(): T {
        return this.value;
    }

    setValue(value: T): void {
        this.value = value;
    }
}
const numberBox = new Box<number>(100);
const stringBox = new Box<string>("Hello TypeScript");
console.log("Question 16: ")
console.log("Number Box:", numberBox.getValue());
console.log("String Box:", stringBox.getValue());


 
// 17. Singleton Logger
class Logger {
    private static instance: Logger;

    private constructor() {}

    static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }
    log(message: string): void {
        console.log(`[LOG]: ${message}`);
    }
}
const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();
logger1.log("Application started.");
console.log("Question 17: ")
console.log(
    "Same instance:",
    logger1 === logger2
);


 
// 18. MathUtil
class MathUtil {
    private constructor() {}
    static add(a: number, b: number): number {
        return a + b;
    }
    static subtract(a: number, b: number): number {
        return a - b;
    }
    static multiply(a: number, b: number): number {
        return a * b;
    }
    static divide(a: number, b: number): number {
        if (b === 0) {
            throw new Error("Cannot divide by zero.");
        }
        return a / b;
    }
}
console.log("Question 18: ")
console.log("Add:", MathUtil.add(10, 5));
console.log("Subtract:", MathUtil.subtract(10, 5));
console.log("Multiply:", MathUtil.multiply(10, 5));
console.log("Divide:", MathUtil.divide(10, 5));


 
// 19. Method overriding and polymorphism
class AnimalPolymorphism {
    constructor(public name: string) {}
    makeSound(): void {
        console.log(`${this.name} makes a sound.`);
    }
}
class DogPolymorphism extends AnimalPolymorphism {
    override makeSound(): void {
        console.log(`${this.name} says Woof!`);
    }
}
class CatPolymorphism extends AnimalPolymorphism {
    override makeSound(): void {
        console.log(`${this.name} says Meow!`);
    }
}
const animals: AnimalPolymorphism[] = [
    new DogPolymorphism("Dog"),
    new CatPolymorphism("Cat")
];
console.log("Question 19: ")
animals.forEach(animal => {
    animal.makeSound();
});


 
// 20. Vehicle interface -> Car and Bike
interface Vehicle {
    start(): void;
    stop(): void;
}
class VehicleCar implements Vehicle {
    start(): void {
        console.log("Car started.");
    }
    stop(): void {
        console.log("Car stopped.");
    }
}
class Bike implements Vehicle {
    start(): void {
        console.log("Bike started.");
    }
    stop(): void {
        console.log("Bike stopped.");
    }
}
const vehicleCar = new VehicleCar();
const bike = new Bike();
console.log("Question 20: ")
vehicleCar.start();
vehicleCar.stop();
bike.start();
bike.stop();


 
// 21. Generic Repository
class Repository<T> {
    private items: T[] = [];
    add(item: T): void {
        this.items.push(item);
    }
    getAll(): T[] {
        return [...this.items];
    }
}
const userRepository = new Repository<User>();
userRepository.add(new User("Alice"));
userRepository.add(new User("Bob"));
console.log("Question 21: ")
console.log("Users:", userRepository.getAll());


 
// 22. Stack
class Stack<T> {
    private items: T[] = [];
    push(item: T): void {
        this.items.push(item);
    }
    pop(): T | undefined {
        return this.items.pop();
    }
    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }
    isEmpty(): boolean {
        return this.items.length === 0;
    }
}
const stack = new Stack<number>();
stack.push(10);
stack.push(20);
stack.push(30);
console.log("Question 22: ")
console.log("Peek:", stack.peek());
console.log("Pop:", stack.pop());
console.log("Peek:", stack.peek());
console.log("Is Empty:", stack.isEmpty());


 
// 23. Payment interface
interface Payment {
    pay(amount: number): void;
}
class CashPayment implements Payment {
    pay(amount: number): void {
        console.log(`Paid $${amount} with cash.`);
    }
}
class CardPayment implements Payment {
    pay(amount: number): void {
        console.log(`Paid $${amount} with card.`);
    }
}

const cashPayment = new CashPayment();
const cardPayment = new CardPayment();
console.log("Question 23: ")
cashPayment.pay(100);
cardPayment.pay(200);


 
// 24. Abstract Appliance
abstract class Appliance {
    abstract turnOn(): void;
}
class Fan extends Appliance {
    turnOn(): void {
        console.log("Fan is turned on.");
    }
}
class AirConditioner extends Appliance {
    turnOn(): void {
        console.log("Air conditioner is turned on.");
    }
}
const fan = new Fan();
const airConditioner = new AirConditioner();
console.log("Question 24: ")
fan.turnOn();
airConditioner.turnOn();


 
// 25. Shape with static describe()
class ShapeDescription {
    static describe(): void {
        console.log(
            "A shape is a geometric figure with properties such as area."
        );
    }
}
console.log("Question 25: ")
ShapeDescription.describe();


 
// 26. Order with list of products
class Order {
    constructor(public products: Product[] = []) {}

    addProduct(product: Product): void {
        this.products.push(product);
    }
    calculateTotal(): number {
        return this.products.reduce(
            (total, product) => total + product.price,
            0
        );
    }
}

const order = new Order();

order.addProduct(new Product("Keyboard", 80));
order.addProduct(new Product("Mouse", 120));
order.addProduct(new Product("Monitor", 250));
console.log("Question 26: ")
console.log("Order total:", order.calculateTotal());


 
// 27. Teacher extends Person
class Teacher extends Person {
    constructor(
        name: string,
        age: number,
        public subject: string
    ) {
        super(name, age);
    }
    introduce(): void {
        console.log(
            `I am ${this.name}, ${this.age} years old. I teach ${this.subject}.`
        );
    }
}
const teacher = new Teacher(
    "Mr. Hai",
    35,
    "Mathematics"
);
console.log("Question 27: ")
teacher.introduce();


 
// 28. Animal with protected makeSound()
class AnimalProtected {
    constructor(protected name: string) {}

    protected makeSound(): void {
        console.log(`${this.name} makes a sound.`);
    }
    public speak(): void {
        this.makeSound();
    }
}
class DogProtected extends AnimalProtected {
    protected override makeSound(): void {
        console.log(`${this.name}: Woof!`);
    }
}
class CatProtected extends AnimalProtected {
    protected override makeSound(): void {
        console.log(`${this.name}: Meow!`);
    }
}

const dogProtected = new DogProtected("Buddy");
const catProtected = new CatProtected("Kitty");
console.log("Question 28: ")
dogProtected.speak();
catProtected.speak();


 
// 29. Movable interface -> Car and Robot
interface Movable {
    move(): void;
}

class MovableCar implements Movable {
    move(): void {
        console.log("Car is moving.");
    }
}

class Robot implements Movable {
    move(): void {
        console.log("Robot is moving.");
    }
}

const movableCar = new MovableCar();
const robot = new Robot();
console.log("Question 29: ")
movableCar.move();
robot.move();


 
// 30. School with Students and Teachers
class School {
    private students: Student[] = [];
    private teachers: Teacher[] = [];

    addStudent(student: Student): void {
        this.students.push(student);
    }

    addTeacher(teacher: Teacher): void {
        this.teachers.push(teacher);
    }

    displayInfo(): void {
        console.log("\n===== SCHOOL INFORMATION =====");
        console.log("\nStudents:");
        this.students.forEach(student => {
            console.log(
                `Name: ${student.name}, Age: ${student.age}, Grade: ${student.grade}`
            );
        });
        console.log("\nTeachers:");
        this.teachers.forEach(teacher => {
            console.log(
                `Name: ${teacher.name}, Age: ${teacher.age}, Subject: ${teacher.subject}`
            );
        });
    }
}
const school = new School();
console.log("Question 30: ")
school.addStudent(
    new Student("Thu", 20, 8.5)
);
school.addStudent(
    new Student("Hung", 21, 9)
);
school.addTeacher(
    new Teacher("Mr. Hai", 35, "Mathematics")
);
school.addTeacher(
    new Teacher("Ms. Anna", 30, "English")
);
school.displayInfo();
