const userData = require('../Data/users.json');
const User = require('./classes/User.js');

const {GetActiveOperations} = require('./OpeManager.js')

//Load json data from  users.json file into map
const userMap = new Map();

userData.users.forEach(user => {
    userMap.set(user, user);
});

function LogOn(ws, data){

    
    switch (data.action) {
        case "logon":
            return loginUser(ws, data.user);   
        default:
            console.log(`Unknown action: ${data.action}`);
            ws.send(JSON.stringify({ action: "error", message: `Unknown action: ${data.action}` }));
            break;      
    }
}
// User Validation and Initialization Function
function loginUser(ws, userIn) {

    let msg = {
        action:"login",
        data:{}
    }
    console.log(`Attempting to login user: ${userIn.username}`);
    const foundUser = FindUserByUsername(userIn.username);

    //User Check and invalid user/password Handaling
    if (!foundUser) {
        console.log(`User not found: ${userIn.username}`);
        // Error Message For no user Found
        msg.data = {
            action: "error",
            err_msg: "Invalid username or password"
        };

        // ws.send(JSON.stringify(msg));
        return msg;
    }
    else{
        //  Validate user Password
        if (foundUser.Password !== userIn.password) {
            console.log(`Invalid password for user: ${userIn.username}`);
            
            msg.data = {
            action: "error",
            err_msg: "Invalid username or password"
        };

            return msg;
        }

        //Valid user Found, Create User Object and assign to ws.user for future reference
        console.log(`User found: ${foundUser.EmpNumber}: making Object`);

        const user = new User(foundUser);
        user.logedin = true;
        ws.user = user;

        msg = {
            "action": "login",
            "data": {
                "action" : "login_success",
                "user": user.getUserInfo(),
        
            }
        }

        console.log(`User object ${JSON.stringify(msg)}`);
        
        return msg;
        
    }

}

// User Lookup Function
function FindUserByUsername(username) {

    console.log(`Searching for user: ${username}`);

    for (const [key, value] of userMap.entries()) {
        console.log(`Checking user: ${value.EmpNumber}`);
        if (value.EmpNumber === username) {
            console.log(`User found: ${value.EmpNumber}`);
            return value;
        }
    }
   return null;
}

module.exports = { LogOn }