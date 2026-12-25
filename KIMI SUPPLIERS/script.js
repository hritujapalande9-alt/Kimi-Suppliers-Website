console.log("Welcome to KIMI SUPPLIERS");
console.log("Reliable transportation services");
console.log("Building stronger foundation");

let companyName="KIMI SUPPLIERS";
let service="Transportation and Services";
let businesslocation="Chiplun";
let vehiclecount=3;
let isvehicleavailable=true;
console.log(companyName);
console.log(service);
console.log(businesslocation);

console.log(typeof companyName);
console.log(typeof service);
console.log(typeof businesslocation);
console.log(typeof vehiclecount);
console.log(typeof isvehicleavailable);

let costofTrip=3500;
let numoftrips=3;

let totalcost=costofTrip*numoftrips;
let amtpaid=5000;
let pendingamt=totalcost-amtpaid;

console.log("Total Amount:",totalcost);
console.log("Pending Amount:",pendingamt);

let vehicleavailable=true;
let paymentcompleted=false;
console.log(vehicleavailable && paymentcompleted);

let distance=15;
if (distance <= 10) {
    console.log("Charge: Rs. 1000");
} else if (distance <= 20) {
    console.log("Charge: Rs. 2000");
} else {
    console.log("Charge: Rs. 3000");
}
// Displaying no.of vehicles using loop;
// for(i=1;i<=3;i++){

//     console.log("Vehicle",i)

// }

// let i=1;
// while(i<=3){
//     console.log("Vehicle count: ",i);
//     i++;
// }

// let i=1;
// do{
//     console.log("Vehicle count: ",i);
//     i++;
// }while(i<=3);

//exercise:
// for(i=1;i<=10;i++){
//     console.log("Vehicles Count: ",i);

// }

// let i=1;
// while(i<=4){
//     console.log("Dumper",i);
//     i++;
// }

// for(i=1;i<=5;i++){

//     if(i==3){
//         continue;
//     }
//     console.log("Vehicle count is",i);
// }

// Function
function showServices(){
    console.log("Contruction Material Transportation");
    console.log("Sand Transportation");
    console.log("Bulk Material Transportation");
}
showServices();

// function showVehicle(name){
//     console.log("Our vehicle is,"+ name);
    
// }
    
// showVehicle("dumper1");
// showVehicle("dumper2");
// showVehicle("tractor");

// return and multiple parameters
function calculateBill(distance,rate){
    return distance*rate;
}
let totalBill=calculateBill(3,1500);
console.log(totalBill);

// arrow function
const showVehicle=(name)=>{
    console.log("Our vehicle is",name);
};
showVehicle("Dumper");

// array
let services=["construction material transportation","sand transportation","bulk material shifting","road construction transportation"];
console.log(services);
console.log(services[0]);
console.log(services[1]);
console.log(services[2]);
console.log(services[3]);

let vehicles=["dumper1","dumper2"];

vehicles.push("tractor");
console.log(vehicles);

vehicles.pop("tractor");
console.log(vehicles);

vehicles.unshift("tractor");
console.log(vehicles);

vehicles.shift("tractor");
console.log(vehicles);
vehicles[1]="truck";
console.log(vehicles);

// loops in array
// let services1=["reliable","fast","quick"];
// for(let i=0;i<services1.length;i++) {
//     console.log(services1[i]);
//     console.log(services1.include("reliable"));
// }
    
let vehicles1 = ["Dumper", "Tractor", "Truck", "JCB"];
console.log(vehicles1.indexOf("Dumper"));
console.log(vehicles1.indexOf("Tractor"));
console.log(vehicles1.indexOf("Truck"));
console.log(vehicles1.indexOf("JCB"));

// object
let company={
    name:"KIMI SUPPLIERS",
    location:"Ratnagiri",
    service:"Transportation",
    established:2020,
}
console.log(company);
console.log(company.name);
console.log(company.location);

// add
company.owner="Kiran Palande";
console.log(company);

// update
company.service="Transportation and dumper services";
console.log(company);

// delete
delete company.established;
console.log(company);

// nested objects
let vehicle = {
    name: "Dumper",
    capacity: "10 Tons",

    details: {
        color: "Yellow",
        wheels: 6
    }
};
console.log(vehicle.name);
console.log(vehicle.capacity);
console.log(vehicle.details.color);
console.log(vehicle.details.wheels);

// array of objects
let vehiclesinfo = [
    {
        name: "Dumper",
        capacity: "10 Tons",
        price: 5000
    },
    {
        name: "Tractor",
        capacity: "5 Tons",
        price: 2500
    },
    {
        name: "Truck",
        capacity: "15 Tons",
        price: 7000
    }
];
console.log(vehiclesinfo[0].capacity);
console.log(vehiclesinfo[1].name);
console.log(vehiclesinfo[2].price);
console.log(vehiclesinfo[0]);

for(let i=0;i<vehiclesinfo.length;i++){
    console.log(vehiclesinfo[i].name);
    console.log(vehiclesinfo[i].capacity);
    
}

let companyname="kimisuppliers";
console.log(companyname.length);
console.log(companyname.toUpperCase());
console.log(companyname.toLowerCase());
console.log(companyname.trim());

let servicess = "Construction Material Transportation";
console.log(servicess.slice(0,12));
console.log(servicess.replace("Material","Sand"));
console.log(servicess.charAt(0));
console.log(servicess.includes("Transportation"));

let companyy = "  KIMI SUPPLIERS  ";
console.log(companyy.trim());
console.log(companyy.toLowerCase());
console.log(companyy.includes("SUPPLIERS"));
console.log(companyy.trim().length);

// DOM manipulation

let companyHeading = document.getElementById("heading");
let serviceText = document.getElementById("servicer");

console.log(companyHeading);
console.log(serviceText);

let heading2=document.getElementById("heading2");
heading2.innerText="Stronger Foundation";
heading2.style.color="orange";
heading2.style.fontSize="45px";

let message=document.getElementById("message");
message.innerText="Welcome to KIMI SUPPLIERS";
message.innerHTML="<b>Welcome to KIMI SUPPLIERS</b>";

let paragraph=document.querySelector(".description");
paragraph.innerText="Reliable transportation services";
paragraph.style.color="orange";
paragraph.remove();

let greetings= document.querySelectorAll(".message");
console.log(greetings);
greetings.forEach(function(item){
    item.style.color="blue";
});

let newparagraph=document.createElement("p");
newparagraph.innerText="Thankyou for visiting our website";
document.body.appendChild(newparagraph);

let offer=document.getElementById("offer");
console.log(offer);
offer.remove();

// event listners
let button=document.getElementById("submitBtn");
button.addEventListener("click",function(){
    console.log("Your form has been submitted");
});