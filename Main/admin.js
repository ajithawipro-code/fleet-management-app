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

     if(regNo=="" || driver_name=="")
     {
        alert("Please enter the required details");
     }
     else{
      vehicles.push(vehicle);
    displayVehicles();
     }
  

});

function displayVehicles(list=vehicles){
    let container=document.getElementById("container");
    container.innerHTML="";
    for(let i=0;i<list.length;i++)
    {
        let cardElement=document.createElement("div");
        cardElement.classList.add("card");
        cardElement.innerHTML=`<img src="${list[i].imageUrl}" width="300">
                                <p><b>RegNo:${list[i].RegNo}</b></p>
                               <p><b>Category:${list[i].Category}</b></p>
                               <p><b>DriverName:${list[i].DriverName}</b></p>
                               <p><b>Availability:${list[i].Availability}</b></p>`
               container.appendChild(cardElement);   
   

                  let update=document.createElement("button");
    update.textContent="UpdateDriver";
    cardElement.appendChild(update);
                 
    let deletebtn=document.createElement("button");
    deletebtn.textContent="Delete";
    cardElement.appendChild(deletebtn);
    deletebtn.addEventListener('click',()=>{
        vehicles.splice(vehicles.indexOf(list[i],1));
        displayVehicles();   
   


    })

    }    
}

let filter_val=document.getElementById("category");
filter_val.addEventListener('change',()=>{
    let selected=filter_val.value;
    if(selected==="All")
    {
        displayVehicles();
    }
    else{
        let filtered_array=vehicles.filter(a=>a.category===selected)
        displayVehicles(filtered_array);
    }
})
