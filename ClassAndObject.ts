class Car{
    brand : string;
    color: string;
    constructor(brand:string,color:string){
        this.brand=brand;
        this.color=color
    }

    start():void{
        console.log(`${this.brand} car with color ${this.color} is started`)
    }

    stop():void{
        console.log(`${this.brand} car with color ${this.color} is stopped`)
    }


}

const honda = new Car("honda", "red")
honda.start();
honda.stop();


//Greet class
//message:string,name:string parameters
//namaste():void method
//console.log print message


class Greet {
    message:string
    name:string
    constructor(message:string,name:string){
        this.message=message
        this.name=name
    }

    namaste():void{
        console.log(`Namaste ${this.name}, ${this.message}`)
    }
}

const greet = new Greet("Nikesh","Hello Everyone")

greet.namaste()


//Clac - Class
//areaofcircle() - method 
//areaofsquare() - method
//checkevennumber() - method
//summary() - method

class Clac{
    radius: number
    length:number
    checkNumber:number
    constructor(radius:number,length:number,checkNumber:number){
        this.radius=radius
        this.length=length
        this.checkNumber=checkNumber
    }
    areaOfCircle():number{
        return 3.14* this.radius*this.radius;
    }
    areaOfSquare():number{
        return this.length*this.length;
    }
    checkEvenNumber():boolean{
        return this.checkNumber%2===0;
    }

    summary():void{
        console.log(`The Are Of Circle is: ${this.areaOfCircle()}`);
        console.log(`The Area of Square is: ${this.areaOfSquare()}`);
        console.log(`The given number ${this.checkNumber} is ${this.checkEvenNumber()}`);
    }

}

const cal= new Clac(2,30.5, 8)

cal.summary();



class StudentCard{
    private pin:number
    public  name:string
    constructor(pin:number, name:string){
        this.pin=pin
        this.name=name
    }

    checkPin(enterPin:number): boolean{
        return enterPin===this.pin
    }
}

const student = new StudentCard(1234,"Ramesh")


console.log(`THe name of student is ${student.name}`)
if(student.checkPin(1234)){
    console.log(`${student.name} enterd the coorect pin.`)
}else{
    console.log(`${student.name} enterd the wrong pin`)
}




class Bank{
    constructor(private accountBalance:number){
        this.accountBalance=accountBalance
        console.log("Account Successfully opend !! Your Opeaning Balance is:"+this.accountBalance)
    }
    public deposit(amount:number):void{
        if(amount>0){
            this.accountBalance+=amount
            console.log(`${amount} is deposited successfully. 
                Your new balance is ${this.accountBalance}!`)
        }
        else{
            console.log(`Deposit amout must be greater than 0`)
        }
    }
    public withdraw(amount:number):void{
        if(amount>0 && amount<=this.accountBalance){
            this.accountBalance-=amount
            console.log(`${amount} is Withdrawn successfully.
                Your new balance is ${this.accountBalance}`)
        }
        else{
            console.log(`Withdraw Amount must be equal or less 
                than the total balance`)
        }
    }

    public checkBalance():void{
        console.log(`Your Balance is ${this.accountBalance}`)
    }
}

const acc = new Bank(1000);
acc.deposit(2000)
acc.withdraw(100)
acc.checkBalance()
const nicacc = new Bank(3000);





class Person {
    constructor(public name:string, public age:number){}

    introduce():void{
        console.log(`Hello my name is ${this.name} and 
            my age is ${this.age}`)
    }
}

class Student extends Person{
    constructor(name:string,age:number,public studentId:number){
        super(name,age)
    }
    introduce(): void {
        console.log(`Hi my name is ${this.name} and 
            my student id is ${this.studentId}`)
    }

    learning():void{
        console.log(`Student with student id ${this.studentId} 
            is learning TypeScript`)
    }
}

const ram = new Student("Ram Sharma",9800000000,230016)
const shyam= new Person("Shyam Sharma",9800000000)
ram.introduce()
ram.learning()
shyam.introduce()



class Animal {
    makeSound():void{
        console.log("Sound Of Some Animal")
    }
}

class Dog extends Animal{
    makeSound(): void {
        console.log("Dog: Bhau Bhau !!")
    }
}

class Cat extends Animal{
    makeSound(): void {
        console.log("Cat: Meo Meo !!")
    }
}

class Cow extends Animal{
    makeSound(): void {
        console.log("Cow: Boooo Boooo !!")
    }
}

const pets: Animal[] = [new Dog(), new Cat() , new Cow()];

pets.map((animal)=>{
    animal.makeSound()
})

abstract class Vehicle{
    constructor(public brand:string){}

    abstract startEngine():void;

    honk():void{
        console.log(`${this.brand}:beep beep!!`);
    }
}

class ElectircCar extends Vehicle{
    startEngine(): void {
        console.log(`${this.brand}: battery:ok -> silent motor on`)
    }
}

class MotorBike extends Vehicle{
    startEngine(): void {
        console.log(`${this.brand}: engine:ok-> broom broom`)
    }
}

new ElectircCar("tesla").startEngine();
new MotorBike("Honda").startEngine();
new MotorBike("Honda").honk()
