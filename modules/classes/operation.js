

class operation{

    constructor(opeName, OpeCode){
        this.operation = opeName
        this.code = OpeCode
        this.launch = new Date()
        // console.log("Operation Created: " + this.operation + " | Code: " + this.code + " | Launch Time: " + this.launch)
    }

    getOpeInfo(){
        return {opeName: this.operation, opeCode: this.code}
    }

    getOpeCode(){
        return this.code
    }
}

module.exports = operation;