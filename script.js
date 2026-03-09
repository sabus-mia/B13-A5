
// LOGIN FUNCTION

function login(){

const user = document.getElementById("username").value
const pass = document.getElementById("password").value

if(user==="admin" && pass==="admin123"){

window.location.href="index.html"

}else{

alert("Wrong Credentials")

}

}


// LOAD ALL ISSUES

function loadAll(){

showSpinner()

fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")

.then(res=>res.json())

.then(data=>{

displayIssues(data.data)

hideSpinner()

})

}


// LOAD OPEN ISSUES

function loadOpen(){

fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")

.then(res=>res.json())

.then(data=>{

const openIssues=data.data.filter(issue=>issue.status==="open")

displayIssues(openIssues)

})

}


// LOAD CLOSED ISSUES

function loadClosed(){

fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")

.then(res=>res.json())

.then(data=>{

const closedIssues=data.data.filter(issue=>issue.status==="closed")

displayIssues(closedIssues)

})

}


// DISPLAY ISSUES

function displayIssues(issues){

const container=document.getElementById("issue-container")

container.innerHTML=""

issues.forEach(issue=>{

const card=document.createElement("div")

const color=issue.status==="open"?"green":"purple"

card.className="card"

card.style.borderTop=`5px solid ${color}`

card.innerHTML=`

<h3>${issue.title}</h3>

<p>${issue.description}</p>

<p>Status: ${issue.status}</p>

<p>Author: ${issue.author}</p>

<p>Priority: ${issue.priority}</p>

`

card.onclick=()=>loadIssue(issue.id)

container.appendChild(card)

})

}


// LOAD SINGLE ISSUE

function loadIssue(id){

fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`)

.then(res=>res.json())

.then(data=>{

document.getElementById("modalTitle").innerText=data.data.title

document.getElementById("modalDesc").innerText=data.data.description

document.getElementById("issueModal").showModal()

})

}


// CLOSE MODAL

function closeModal(){

document.getElementById("issueModal").close()

}


// SEARCH ISSUE

function searchIssue(){

const text=document.getElementById("searchInput").value

fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`)

.then(res=>res.json())

.then(data=>displayIssues(data.data))

}


// SPINNER

function showSpinner(){

document.getElementById("spinner").classList.remove("hidden")

}

function hideSpinner(){

document.getElementById("spinner").classList.add("hidden")

}


// AUTO LOAD

if(window.location.pathname.includes("index.html")){

loadAll()

}
`
