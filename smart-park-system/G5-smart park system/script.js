// TAB SWITCHING

function showAdd(){

document.getElementById("addPage").style.display="block";

document.getElementById("receiptPage").style.display="none";


document.getElementById("addTab").classList.add("active");

document.getElementById("receiptTab").classList.remove("active");

}



function showReceipt(){

document.getElementById("addPage").style.display="none";

document.getElementById("receiptPage").style.display="block";


document.getElementById("receiptTab").classList.add("active");

document.getElementById("addTab").classList.remove("active");


loadRecent();

}





// PARKING RATE VALIDATION

let rates={

"Cycle":"10",

"Car / SUV":"100",

"Two Wheeler":"50",

"Heavy Duty Truck":"150"

};





// ADD VEHICLE

function addVehicle(){



let number=document.getElementById("vehicleNumber").value;

let owner=document.getElementById("ownerName").value;

let type=document.getElementById("vehicleType").value;

let fee=document.getElementById("parkingFee").value;



if(number=="" || owner=="" || type=="" || fee==""){


alert("Please fill all details");

return;


}





if(rates[type]!=fee){


alert("Incorrect parking fee");

return;


}





let vehicle={

number:number,

owner:owner,

type:type,

fee:fee

};





let vehicles=JSON.parse(localStorage.getItem("vehicles")) || [];





// duplicate check

let exist=vehicles.some(v=>v.number==number);


if(exist){


alert("Vehicle already exists");

return;


}





vehicles.push(vehicle);


localStorage.setItem(

"vehicles",

JSON.stringify(vehicles)

);





// RECEIPT UPDATE


document.getElementById("rOwner").innerHTML=owner;

document.getElementById("rNumber").innerHTML=number;

document.getElementById("rAmount").innerHTML="₹"+fee+".00";





alert("Vehicle Added Successfully");





// clear form

document.getElementById("vehicleNumber").value="";

document.getElementById("ownerName").value="";

document.getElementById("vehicleType").value="";

document.getElementById("parkingFee").value="";





showReceipt();



}







// RECENT VEHICLES


function loadRecent(){


let list=document.getElementById("recentList");


if(!list)
return;



let vehicles=

JSON.parse(localStorage.getItem("vehicles")) || [];



list.innerHTML="";



vehicles.reverse().forEach(v=>{


list.innerHTML+=`

<div class="vehicle-item">


<div>

<b>${v.number}</b>

<br>

${v.owner}

</div>



<button class="remove-btn"

onclick="removeVehicle('${v.number}')">

Remove

</button>


</div>


`;



});


}






// REMOVE VEHICLE


function removeVehicle(number){



let vehicles=

JSON.parse(localStorage.getItem("vehicles")) || [];



vehicles=vehicles.filter(v=>v.number!=number);



localStorage.setItem(

"vehicles",

JSON.stringify(vehicles)

);



loadRecent();



}






// LOAD DATA WHEN OPEN


window.onload=function(){


loadRecent();


};