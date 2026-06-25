let priorityLoaded = false;

// ================= LOGIN =================
function login(){

  const id = document.getElementById("armyNo").value;
  const pass = document.getElementById("password").value;

  if(!id || !pass) return alert("Fill all");

  usersRef.child(id).once("value", snap => {

    if(!snap.exists()){
      return alert("User not found");
    }

    const u = snap.val();

    if(u.password !== pass){
      return alert("Wrong password");
    }

    currentUser = id;

    loadProfile();
    loadPriority();
  });
}

// ================= LEAVE =================
function saveLeave(){

  if(!currentUser) return alert("Login first");

  const days = parseInt(document.getElementById("leaveDays").value);
  if(!days) return;

  const leaveStart = new Date().toISOString().split("T")[0];

  let d = new Date();
  d.setDate(d.getDate() + days);

  const joinDate = d.toISOString().split("T")[0];

  usersRef.child(currentUser).update({
    leaveStart,
    leaveDays:days,
    joinDate,
    status:"ON LEAVE"
  });

  loadProfile();
  loadPriority();
}

// ================= PROFILE =================
function loadProfile(){

  if(!currentUser) return;

  usersRef.child(currentUser).once("value", snap => {

    const u = snap.val();
    if(!u) return;

    document.getElementById("profile").innerHTML = `
      <h3>Profile</h3>
      <p>ID: ${u.armyNo}</p>
      <p>Name: ${u.name}</p>
      <p>Rank: ${u.rank}</p>
      <p>Company: ${u.coy}</p>
      <p>Status: ${u.status}</p>
    `;
  });
}

// ================= PRIORITY (FIXED) =================
function loadPriority(){

  if(priorityLoaded) return;
  priorityLoaded = true;

  usersRef.on("value", snap => {

    const data = snap.val() || {};

    let arr = Object.values(data).map(u => {

      let join = u.joinDate ? new Date(u.joinDate) : new Date();
      let days = Math.floor((new Date() - join)/(1000*60*60*24));

      if(u.status === "ON LEAVE") days = -1;

      return {...u, days};
    });

    arr.sort((a,b)=> b.days - a.days);

    let html = `<table>
      <tr>
        <th>#</th>
        <th>ID</th>
        <th>Name</th>
        <th>Rank</th>
        <th>Company</th>
        <th>Status</th>
        <th>Days</th>
      </tr>`;

    arr.forEach((u,i)=>{

      html += `
      <tr>
        <td>${i+1}</td>
        <td>${u.armyNo}</td>
        <td>${u.name}</td>
        <td>${u.rank}</td>
        <td>${u.coy}</td>
        <td>${u.status}</td>
        <td>${u.days}</td>
      </tr>`;
    });

    html += "</table>";

    document.getElementById("priority").innerHTML = html;
  });
}