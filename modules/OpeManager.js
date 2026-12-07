const operationData = require("../Data/Operations.json")    //Data Set

const AirOffOn = require("./classes/ops/AirOffOn.js")       //Operation Child Class


// Array of active Operation objects, Each operation is an instance of a child class of the Operation class
let ActiveOperations = []

//Serch For and Start Operation by OpeCode
// TODO: Handale Operations that are alredy Launched and prevent duplicates
// TODO: Add Other Operations and their child classes
function StartOperation(opeCode){
   operationData.operation.forEach(ope => {
    if(ope.OpeCode === opeCode){
        console.log("opeCode Found: " + ope.OpeName)
        
        let newOpe;
        switch(ope.OpeCode){
            case "AirOffOn":
                newOpe = new AirOffOn(ope);
                ActiveOperations.push(newOpe);
                break;
            default:
                console.log("Unknown operation code: " + ope.OpeCode)
                break;
        }

    }

   })
}

//Get List of Active Operations, Rolles and Teams for a Specific Operation
function GetOpp(ws, data){

    const msg = {
        action:"opp",
        data:{}
    }
    switch(data.action){
        // Return List of Active Operations
        case "get_opp":
            let activeOpp = []
            for (const activeOpe of ActiveOperations) {
                let oppInfo = activeOpe.getOpeInfo();
                activeOpp.push(oppInfo);
            }

            msg.data = {
                action: "opp_list",
                data: activeOpp
            }
            return msg;

        // Return List of Roles for a Specific Operation
        case "get_roles":
            return msg;

        // return List of Teams for a Specific Operation
        case "get_teams":
            return msg;
    }
}

function SetOpp(ws, data){

    // User Selects Active Operation, User is presented with a list of Rolles for that operation
    // User Selects Operation Role, User is presetned with a list of Active Teams if rolle is subordinate or a list of all teams if rolle is a team lead
    // User selects a Team, If roll is subordinets user is added to request join Que, If roll is team lead user is added to the team and the team is launched if it is not already active

    // TODO: Set user Rolle
    // TODO:: Return List of Active Teams/Avalable Teams
    // TODO: Set User Team, Add user to team Object and Launch Team if user is a team lead

    let ope
    let operation
    if(ws.user.getOpe() !== null){
        operation = ws.user.getOpe();
    }else{
        operation = data.opeCode;
    }
    
    for (const activeOpe of ActiveOperations) {
        if(activeOpe.getOpeCode() === operation){
        ope = activeOpe;
    }
    }

    let msgResponse

    switch(data.action){
        case "ope":
            //Set User Operation and return list of roles for that operation
            ws.user.setOpe(data.opeCode);
            // Return list of roles for the specified operation
            msgResponse = ope.StartNewUser();
            break;

        case "define":
            //Define user role and assignment based on operation
            msgResponse = ope.DefineUser(data.subAction, ws.user);
            break;
        
        default:
            console.log("Unknown action: " + data.action)
            break;
    }

    return {"action": "setOpe",
            "data": msgResponse
        };
}

//Get list of Active Operations and return to calling function
function GetActiveOperations(){
    const activeOpe = [];
    ActiveOperations.forEach(ope => {
        activeOpe.push(ope.getOpeInfo());
    });
    return activeOpe;
}

//Get list of Roles For a Spacifiv Operation and return to calling function
function GetRolesForOperation(opeCode){
    for (const ope of ActiveOperations) {
        if(ope.getOpeCode() === opeCode){
            return ope.getRoleList();
        }
    }
    return null;
}

module.exports = { StartOperation, GetActiveOperations, GetOpp };