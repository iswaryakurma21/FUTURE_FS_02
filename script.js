let leads = JSON.parse(localStorage.getItem("leads")) || [];

displayLeads();

function addLead(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let source=document.getElementById("source").value;

let lead={
name:name,
email:email,
source:source,
status:"New"
};

leads.push(lead);

localStorage.setItem("leads",JSON.stringify(leads));

displayLeads();

}

function changeStatus(index){

if(leads[index].status==="New")
leads[index].status="Contacted";

else if(leads[index].status==="Contacted")
leads[index].status="Converted";

localStorage.setItem("leads",JSON.stringify(leads));

displayLeads();

}

function deleteLead(index){

leads.splice(index,1);

localStorage.setItem("leads",JSON.stringify(leads));

displayLeads();

}

function displayLeads(){

let table="";

for(let i=0;i<leads.length;i++){

table+=`
<tr>
<td>${leads[i].name}</td>
<td>${leads[i].email}</td>
<td>${leads[i].source}</td>
<td>${leads[i].status}</td>
<td>
<button onclick="changeStatus(${i})">Update</button>
<button onclick="deleteLead(${i})">Delete</button>
</td>
</tr>
`;

}

document.getElementById("leadTable").innerHTML=table;

}