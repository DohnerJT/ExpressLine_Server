const operation = require("../operation.js");
const Team = require("./AirOffOnTeam.js");


class AirOffOn extends operation{
    // List of Teams for the Operation
    teamList = []
    teamActive = []

    teamRoles = []

    constructor(data){
        
        super(data.OpeName, data.OpeCode)

        // Populate Team List From Data File
       data.Teams.forEach( team => {
            let newTeam = new Team(team.Team_Code, team.Team_Name)
            this.teamList.push(newTeam)
        })

        data.Roles.forEach( role => {
            this.teamRoles.push({ Role_Code: role.Role_Code, Role_Name: role.Role_Name })
        })
       
    }

    getOpeInfo(){
        return super.getOpeInfo()
    }

    getOpeCode(){
        return super.getOpeCode()
    }

    getRoleList(){
        
        return this.teamRoles
    }

    StartNewUser(){
        return {
            "action": "OpeRole",
            "role": this.getRoleList()
        }
    }

    DefineUser(data, user){

        switch(data.action){
            case "role":
                user.setRole(data.roleCode);

                if(data.roleCode === "GC"){
                    return {
                        "action": "OpeTeams_Full",
                        "team": this.GCTeamList()
                    }
                }else{
                    return {
                        "action": "OpeTeams_Active",
                        "team": this.ActiveTeamList()
                    }
  
                }
            case "team":
                if(user.role === "GC"){
                    //launch Team if not already active and add user to team as Ground Captin
                    if(!this.CheckTeamActive(data.teamCode)){
                        this.LaunchTeam(data.teamCode, user)
                        return {
                            "action": "launch"

                        }
                    }else{
                        //Add user to team as co Ground Captin if team is already active
                        return {
                            "action": "launch"
                            
                        }
                    }
                }else{}
                break;
            default:
                console.log("Unknown action: " + data.action)
                break;
        }
    }

    GCTeamList(){
        let list = []
        this.teamList.forEach(team => {

            let teamElement = {Team_Code: team.getTeamCode(), Team_Name: team.getTeamName(), Team_Active: team.getTeamActive()}
            list.push(teamElement)
        })
        return list
    }

    ActiveTeamList(){
        let list = []
        this.teamActive.forEach(team => {

            let teamElement = {Team_Code: team.getTeamCode(), Team_Name: team.getTeamName()}
            list.push(teamElement)
        })
        return list
    }

    //Check if a team is active and return true or false
    CheckTeamActive(teamCode){
        this.teamActive.forEach(team => {
            if(team.getTeamCode() === teamCode){
                return true
            }else{
                return false
            }

        })
    }

    LaunchTeam(teamCode, user){
        this.teamList.forEach(team => {
            if(team.getTeamCode() === teamCode){
                //Launch Team
                team.TeamLaunch(user)
                //Add team to active list
                this.teamActive.push(team)
                //Add pointer to team object to user object
                user.setTeam(team)
                return {
                    "action": "Team Launched",
                }
            }
        })
    }
 
}

module.exports = AirOffOn;