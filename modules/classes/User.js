


class User {

    constructor(data){
        
        this.uName = data.displayName;
        this.EmpNum = data.EmpNumber;

        this.logedin = false;
        this.ope = null;
        this.role = null;
        this.team = null;
    }

    // Testing Function to Print User Data to Console
    Print(){
  
    }

    setOpe(ope){
        this.ope = ope;
    }

    setTeam(team){
        this.team = team;
    }

    setRole(role){
        this.role = role;
    }

    getOpe(){
        return this.ope;
    }

    getUserInfo(){
        return {
            uName: this.uName,
            EmpNum: this.EmpNum,
            ope: this.ope
        }
    }

    isLoggedIn(){
        return this.logedin;
    }

}

module.exports = User;