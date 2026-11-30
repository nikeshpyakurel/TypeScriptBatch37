interface CheckId{
    id:number
}

class Repo<T extends CheckId>{
    private items: T[]= []
    
    //crud operations

    //create
    addItem(item:T):void{
        this.items.push(item)
        console.log("Data added Success")
    }

    //Get
    getAllData():T[]|undefined{
        return this.items
    }

    //GetByID
    getDataById(id:number): T | undefined{
        return this.items.find(item=>item.id===id)
    }

    //delete
    deleteItem(id:number):void{
        this.items= this.items.filter(item=>item.id !==id)
    }

    //update
    updateData(id:number, newData:T):void{
        this.items= this.items.map(item=>item.id===id?newData:item)
    }
}


interface Data {
    id:number,
    username:string,
    role: "admin" | "user" | "superAdmin",
    password:string,
    email:string,
    phoneNo:string,
}

const data =new Repo<Data>()

data.addItem({
    id:101,
    username:"admin",
    role:"admin",
    password:"123456",
    email:"admin@admin.admin",
    phoneNo:"9800000000"
})


data.addItem({
    id:102,
    username:"nikesh",
    role:"admin",
    password:"123456",
    email:"nikesh@nikesh.admin",
    phoneNo:"9800000000"
})


data.addItem({
    id:103,
    username:"suresh",
    role:"admin",
    password:"123456",
    email:"suresh@suresh.admin",
    phoneNo:"9800000000"
})

data.addItem({
    id:104,
    username:"dummy",
    role:"admin",
    password:"123456",
    email:"dummy@dummy.admin",
    phoneNo:"9800000000"
})

data.addItem({
    id:105,
    username:"nikeshpyakurel",
    role:"admin",
    password:"123456",
    email:"nikeshpyakurel32@gmail.admin",
    phoneNo:"9800000000"
})

// console.log(data.getDataById(102))
console.log(data.deleteItem(102))

data.updateData(101,{
    id:101,
    username:"jhon",
    role:"admin",
    password:"123456",
    email:"jhon@jhon.admin",
    phoneNo:"9800000000"

})

console.log(data.getAllData())