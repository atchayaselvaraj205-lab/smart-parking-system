let vehicles=[
    {
        number:"TN49AB1234",
        owner:"Arun",
        slot:"A1"
    },
    {
        number:"TN68CD5678",
        owner:"Priya",
        slot:"B2"
    },
    {
        number:"TN22EF9876",
        owner:"Karthik",
        slot:"C3"
    },
    {
        number:"TN10GH1111",
        owner:"Rahul",
        slot:"D1"
    },
    {
        number:"TN09JK2222",
        owner:"Divya",
        slot:"E2" 
    }
];
function searchVehicle(){
    let vehicleNo =document.getElementById("vehicleNo").value .trim().toUpperCase();
    let result=document.getElementById("result");
    let found=vehicles.find(vehicle =>vehicle.number === vehicleNo);

if (found) {
    result.className="success";

    result.innerHTML = `
    <h3 style="color:green;">✅ Vehicle Found</h3>

    <p><b>Vehicle No :</b> ${found.number}</p>
    <p><b>Owner Name :</b> ${found.owner}</p>
    <p><b>Parking Slot :</b> ${found.slot}</p>
    `;

} else {
    result.className="error";

    result.innerHTML = `
    <h3 style="color:red;">❌ Vehicle Not Found</h3>
    `;

}
}