let vehicles = [];
let addbtn=document.getElementById("addbtn");
addbtn.addEventListener('click',(event)=>{
    event.preventDefault();
    let regNo=document.getElementById("regNo").value;
    let category=document.getElementById("category").value;
    let driver_name=document.getElementById("driver_name").value;
    let availability=document.getElementById("Is_available").value;

    let vehicle={
        RegNo:regNo,
        Category:category,
        DriverName:driver_name,
        Availability:availability,
        imageUrl:"https://coding-platform.s3.amazonaws.com/dev/lms/tickets/5e80fcb6-3f8e-480c-945b-30a5359eb40e/JNmYjkVr3WOjsrbu.png"
    }
    vehicles.push(vehicle);
    displayVehicles();

});

function displayVehicles(list=vehicles){
    let container=document.getElementById("container");
    container.innerHTML="";
    for(let i=0;i<list.length;i++)
    {
        let cardElement=document.createElement("div");
        cardElement.classList.add("card");
        cardElement.innerHTML=`<img src="${list[i].imageUrl}" width="300">
                                <p>RegNo:${list[i].RegNo}</p>
                               <p>Category:${list[i].Category}</p>
                               <p>DriverName:${list[i].DriverName}</p>
                               <p>Availability:${list[i].Availability}</p>`
               container.appendChild(cardElement);


    }
     

}
