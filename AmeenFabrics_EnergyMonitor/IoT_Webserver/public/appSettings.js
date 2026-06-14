// Monitor Firebase connection status
const connectedRef = firebase.database().ref(".info/connected");
const ledIndicator = document.getElementById("ledIndicator");

const dbPathimport = 'Data/import';
const dbPathpf = 'Data/pf';
const dbPathpower = 'Data/power';

const dbPathSD = 'UserInput/startDate';
const dbPathED = 'UserInput/endDate';

// Database references 
var dbRefSD   = database.ref(dbPathSD);
var dbRefED   = database.ref(dbPathED);

var dbRefpower = database.ref(dbPathpower);
var dbRefimport = database.ref(dbPathimport);
var dbRefpf = database.ref(dbPathpf);

connectedRef.on("value", function (snapshot) {
    if (snapshot.val() === true) {
        // Connected
        ledIndicator.style.backgroundColor = "green";
        console.log("✅ Connected to Firebase RTDB.");
    } else {
        // Not connected
        ledIndicator.style.backgroundColor = "red";
        console.log("❌ MQTT Connection Error.");
    }
});

// Attach an asynchronous callback to read the data
dbRefpower.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("activePowerVal").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefimport.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("importval").innerText = snapshot.val();
    document.getElementById("importval2").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefpf.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("PFTval").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});
