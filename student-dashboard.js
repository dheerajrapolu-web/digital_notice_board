if(
localStorage.getItem(
"studentLoggedIn"
)!=="true"
){
window.location.href=
"student-login.html";
}

let notices =
JSON.parse(
localStorage.getItem("notices")
) || [];

function logout(){

localStorage.removeItem(
"studentLoggedIn"
);

window.location.href=
"student-login.html";
}

function displayNotices(data){

let container =
document.getElementById(
"student-container"
);

container.innerHTML="";

if(data.length===0)
{
container.innerHTML=
"<h3>No Notices Found</h3>";
return;
}

data.forEach(n=>{

container.innerHTML += `

<div>

<h3>${n.category}</h3>

<p>
<b>Department:</b>
${n.department}
</p>

<p>${n.message}</p>

<p>
Expiry:
${n.date}
</p>

<p>
Status:
${n.read ? "Read":"Unread"}
</p>

<button
onclick="markRead(${n.id})">
Mark Read
</button>

</div>

`;

});

}

function markRead(id){

let notice =
notices.find(
n=>n.id===id
);

if(notice)
{
notice.read=true;

localStorage.setItem(
"notices",
JSON.stringify(notices)
);

displayNotices(notices);
}

}

function searchNotice(){

let text =
document
.getElementById("search")
.value
.toLowerCase();

let filtered =
notices.filter(
n =>
n.message
.toLowerCase()
.includes(text)
);

displayNotices(filtered);

}

function filterCategory(){

let cat =
document
.getElementById(
"student-category"
)
.value;

if(cat==="All")
{
displayNotices(notices);
return;
}

let filtered =
notices.filter(
n => n.category===cat
);

displayNotices(filtered);

}

function filterDept(){

let dept =
document
.getElementById(
"student-dept"
)
.value;

if(dept==="All")
{
displayNotices(notices);
return;
}

let filtered =
notices.filter(
n =>
n.department===dept
);

displayNotices(filtered);

}

displayNotices(notices);