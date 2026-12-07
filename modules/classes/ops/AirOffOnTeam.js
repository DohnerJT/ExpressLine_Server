
class AirOffOnTeam{
    groundCPT = null
    groundCpt_Co = []
    loadCPT = []
    driver = []
    unassigned = []
    lentDriver = []
    
    constructor(code, name){
        this.code = code;
        this.name = name;
        this.teamActive = false;
        // console.log("Team Created: " + this.name + " | Code: " + this.code + " | Active: " + this.teamActive)

    }

    getTeamCode(){
        return this.code;
    }

    getTeamName(){
        return this.name;
    }

    getTeamActive(){
        return this.teamActive;
    }

    setTeamActive(){
        this.teamActive = true;
    }

    setTeamInactive(){
        this.teamActive = false;
    }

    TeamLaunch(user){
        this.setTeamActive();
        this.groundCPT = user;
    }

}

module.exports = AirOffOnTeam;