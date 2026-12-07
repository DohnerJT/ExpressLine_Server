const { handleMessage } = require('./modules/messageHandler.js');
const { StartOperation, GetActiveOperations} = require('./modules/OpeManager.js');

const WebSocket = require('ws');
const os = require('os');


const portNumber = 8080;
const ipAddress = os.networkInterfaces().eth0[0].address;

const wss = new WebSocket.Server({ port: portNumber });

// MOBILE SYSTEM
// TODO: Continu Working on User Operation assigning/Joining

// DESKTOP SYSTEM
// TODO: Control Operation Signin and Launching

wss.on('listening', () => {
    console.log(`ws://${ipAddress}:${wss.address().port}`);

});
// on connection events
wss.on('connection', (ws, req) => {
    console.log('New client connected');
    console.log(`Client IP: ${req.connection.remoteAddress}`);
    // ws.send('Welcome to the WebSocket server!');

    ws.on('message', (message) => {
        //Incoming Trafic Manager
        //See messageHandler.js Module
        handleMessage(ws, message);

        // console.log(`received from ${ws.user}`);
        // console.log(`Received: ${message}`);
    });
    
    ws.on('close', () => {
        console.log('Client disconnected');
        console.log(`Client IP: ${req.connection.remoteAddress}`);
    });

});

// Auto start Off On Operation for Testing
// See OpeManager.js Moduale
StartOperation("AirOffOn")


// GetActiveOperations()