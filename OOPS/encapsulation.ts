//Creating the program for account detail and use access modifiers 

class BankAccount{
    private accountHolderName: string;
    private accountBalance: number;

    constructor(accountHolderName:string, accountBalance:number){
        this.accountHolderName=accountHolderName;
        this.accountBalance=accountBalance;
    }

    //Get accountholdername
    public getAccountName(){
        return this.accountHolderName
    }

    //set new name to account
    public setAccountName(name:string){
        this.accountHolderName=name
    }

    //Get Balance
    public getBalance(){
        return this.accountBalance
    }

    //Depositing the amount to the bank balance
    public depositAmmount(amount:number){
        if(amount>0){
            this.accountBalance+=amount
            return this.accountBalance
        }else{
            console.log("Amount must be a positive no")
        }
    }

    //Withdraw the amount
    public withdrawAmount(amount:number){
        if(amount>this.accountBalance){
            console.log("Insufficient Amount")
        }
        else{
            this.accountBalance-=amount
            return this.accountBalance
        }
    }



}


let account1= new BankAccount("Praharsh", 30000)
let account2=new BankAccount("Pranjal",600000)


console.log("1" + account1.getAccountName() +"have balance"+ account1.getBalance())
console.log("2" + account1.depositAmmount(20000))

account2.setAccountName("PP")


console.log("3" + account2.getAccountName() +"have balance"+ account2.getBalance())
console.log("4" + account2.withdrawAmount(20000))

