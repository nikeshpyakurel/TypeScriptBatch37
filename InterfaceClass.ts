abstract class Vehicle{
    constructor(public brand:string){}
    abstract startEngine():void;
    checkStatus():void{
        console.log("Status Check")
    }
}

class Bike extends Vehicle{
    constructor(brand:string){
        super(brand)
    }
    startEngine(): void {
        console.log(`Brand Name: ${this.brand} | Engine Check : OK `)
    }



}

const honda = new Bike("honda");
honda.startEngine()


interface StudentStatus{
    id:number,
    name:string,
    helloWorld():void
}

interface StudentDetails extends StudentStatus{
    address?:string,
    contact?:string,
    course:string
}

const student2: StudentDetails={
    id:101,
    name:"ABC",
    helloWorld(){
        console.log('this is student details')
    },
    address:"Kathmandu",
    contact:"9800000000",
    course:"Computing"
}
console.log(student2)

const student1: StudentStatus= {
    id:101,
    name:"Ramesh Thapa",
    helloWorld(){
        console.log("Hello World")
    }
}

console.log(student1.id, student1.name)
student1.helloWorld()


class SutdentComplete implements StudentDetails{
    constructor(
        public id: number,
        public name:string,
        public address:string,
        public contact:string,
        public course:string
    ){}
    helloWorld(): void {
        console.log(`
            id:${this.id}
            name:${this.name}
            address:${this.address}
            contact:${this.contact}
            course:${this.course}
            
            `)
    }
}


const studentCompleteDetails = new SutdentComplete(101,"ABC","Kathmandu","9800000000","Computing")
studentCompleteDetails.helloWorld();