const { LogOn } = require('./login.js');    
const {GetOpp} = require('./OpeManager.js');   

function handleMessage(ws, message) {
    // Process the message and send a response back to the client
    msgJSON = JSON.parse(message);
    // console.log(`Received: ${msgJSON.action} from ${ws.user}`);
    let msg

    //Direct incoming Trafic to the correct module for processing based on the action type
    switch (msgJSON.action) {
        
        case "login":
            // Handle user login
            // See login.js Module
            sendMessage(ws, LogOn(ws, msgJSON.data));
            break;
        case "getOpp":
            // Handle user operation selection, role selection, and team selection/launching
            //See OpeManager.js Module
            if(!ws.user || !ws.user.isLoggedIn()){
                ws.send(JSON.stringify({ action: "error", message: "User not logged in" }));
            }else{
                sendMessage(ws, GetOpp(ws, msgJSON.data));
            }
            break;
        case "setOpe":
            // Handle user operation selection, role selection, and team selection/launching
            //See OpeManager.js Module
            if(!ws.user || !ws.user.isLoggedIn()){
                ws.send(JSON.stringify({ action: "error", message: "User not logged in" }));
            }else{
                sendMessage(ws, SetOpp(ws, msgJSON.data));
            }
                break;
        default:
            console.log(`Unknown action: ${msgJSON.action}`);
            ws.send(JSON.stringify({ action: "error", message: `Unknown action: ${msgJSON.action}` }));
            break;

    }
}

function sendMessage(ws, message) {
    
    let msg = JSON.stringify(message);
    ws.send(msg);
}

module.exports = { handleMessage, sendMessage };