if(
localStorage.getItem("adminLoggedIn")
!== "true"
){
    window.location.href =
    "admin-login.html";
}

let notices =
JSON.parse(localStorage.getItem("notices"))
|| [];

let archived =
JSON.parse(localStorage.getItem("archived"))
|| [];

function saveData(){

    localStorage.setItem(
        "notices",
        JSON.stringify(notices)
    );

    localStorage.setItem(
        "archived",
        JSON.stringify(archived)
    );
}

function logout(){

    localStorage.removeItem(
        "adminLoggedIn"
    );

    window.location.href =
    "admin-login.html";
}

function autoArchive(){

    let today =
    new Date();

    today.setHours(0,0,0,0);

    let active = [];

    notices.forEach(n=>{

        let expiry =
        new Date(n.date);

        expiry.setHours(
            23,59,59,999
        );

        if(expiry < today)
        {
            archived.push(n);
        }
        else
        {
            active.push(n);
        }

    });

    notices = active;

    saveData();
}

document
.getElementById("notice-form")
.addEventListener("submit",
function(e){

e.preventDefault();

let notice = {

id: Date.now(),

category:
document.getElementById("category")
.value,

department:
document.getElementById("department")
.value,

message:
document.getElementById("message")
.value,

date:
document.getElementById("expiry")
.value,

read:false

};

notices.push(notice);

saveData();

displayNotices();

displayArchived();

this.reset();

});

function deleteNotice(id){

notices =
notices.filter(
n => n.id !== id
);

saveData();

displayNotices();
}

function deleteArchived(id){

archived =
archived.filter(
n => n.id !== id
);

saveData();

displayArchived();
}

function displayNotices(){

autoArchive();

let container =
document.getElementById(
"notice-container"
);

container.innerHTML="";

notices.forEach(n=>{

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

<button
onclick="deleteNotice(${n.id})">
Delete
</button>

</div>

`;

});

}

function displayArchived(){

let container =
document.getElementById(
"archive-container"
);

container.innerHTML="";

archived.forEach(n=>{

container.innerHTML += `

<div>

<h3>${n.category}</h3>

<p>
<b>Department:</b>
${n.department}
</p>

<p>${n.message}</p>

<p>
Expired:
${n.date}
</p>

<button
onclick="deleteArchived(${n.id})">
Delete
</button>

</div>

`;

});

}

displayNotices();
displayArchived();