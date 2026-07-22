// to run npx tsx classes_objects.ts

class Employee{
    //Attributes
    private salary:number=0;
    public employeeName:string=""

    //Behaviours
    setSalary(salary:number):void{
        this.salary=salary
    }

    getSalary():number{
        return this.salary
    }

    setName(name:string):void{
        this.employeeName=name
    }

}

let emp1= new Employee()

emp1.setName("Praharsh")
emp1.setSalary(50000)

let emp2= new Employee()

emp2.setName("Pranjal")
emp2.setSalary(80000)

console.log("The employee " + emp1.employeeName + "have salary "+ emp1.getSalary() + "pounds")
console.log("The employee " + emp2.employeeName + "have salary "+ emp2.getSalary() + "pounds")
