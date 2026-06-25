const firebaseConfig = {
  apiKey: "AIzaSyCZxwJzNHxuyqIsuSrRBkOj7uKyOZSbfmU",
  authDomain: "military-leave-system-5d2c2.firebaseapp.com",
  databaseURL: "https://military-leave-system-5d2c2-default-rtdb.firebaseio.com",
  projectId: "military-leave-system-5d2c2"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();
const usersRef = db.ref("users");

const ADMIN_ID = "durnibaragaro";
const ADMIN_PASS = "durnibaragaro";

let isAdmin = false;
let currentUser = null;

// ================= REGISTER =================
function register(){
  const id = document.getElementById("r_id").value;
  const name = document.getElementById("r_name").value;
  const rank = document.getElementById("r_rank").value;
  const coy = document.getElementById("r_coy").value;
  const district = document.getElementById("r_district").value;
  const mobile = document.getElementById("r_mobile").value;
  const pass = document.getElementById("r_password").value;

  if(!id || !pass) return alert("Fill required fields");

  usersRef.child(id).set({
    armyNo:id,
    name,
    rank,
    coy,
    district,
    mobile,
    password:pass,
    leaveStart:"",
    leaveDays:0,
    joinDate:"",
    status:"ACTIVE"
  });

  alert("Registered Successfully");
}

// ================= ADMIN LOGIN (FIXED) =================
function adminLogin(){
  const id = document.getElementById("adminId").value;
  const pass = document.getElementById("adminPass").value;

  if(id === ADMIN_ID && pass === ADMIN_PASS){
    isAdmin = true;
    alert("Admin Login Success");
  }else{
    alert("Wrong Admin Credentials");
  }
}