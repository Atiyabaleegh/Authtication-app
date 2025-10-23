
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";

  import { getAuth , createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup , GoogleAuthProvider , signOut , onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";

  // Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDPLkBeLWAHWm5CBlE9tQIXJyUaj6QlJXw",
    authDomain: "authentication-app-98928.firebaseapp.com",
    projectId: "authentication-app-98928",
    storageBucket: "authentication-app-98928.firebasestorage.app",
    messagingSenderId: "859665823785",
    appId: "1:859665823785:web:22309275f0a592bfcfc438",
    measurementId: "G-438PG3TC6W"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
 const auth = getAuth(app)
 const provider = new GoogleAuthProvider();

//  signup with email and password
document.getElementById("signup-btn")?.addEventListener('click' , () =>{
const email = document.getElementById('signUp-email').value;
const password = document.getElementById('signUp-password').value;
createUserWithEmailAndPassword(auth, email, password)
.then( () =>{
alert("SignUp Successfully ✔");
window.location.href = 'welcome.html';
})

.catch((error) => {
    alert(error.message);
  
})
})

// Login with Email/Password
document.getElementById("login-Btn")?.addEventListener("click", () => {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-passowrd").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Login Successful!");
      window.location.href = "welcome.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// Continue with Google
document.getElementById("googleBtn")?.addEventListener("click", () => {
  signInWithPopup(auth, provider)
    .then(() => {
      alert("Login Successful!");
      window.location.href = "welcome.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// logout button

document.getElementById('logOut')?.addEventListener('click' , ()=>{
  signOut(auth)
  .then(() =>{
    alert("Logout Successfully ✔")
    window.location.href = "index.html";
  })
  .catch((error) =>{
 alert(error.message)
  })
})

// Show user email on welcome page

onAuthStateChanged(auth,(user)=>{
  if(user&& window.location.pathname.includes("welcome.html")){
    document.getElementById('user-email').textContent = user.email;
  }
  else if(!user && window.location.pathname.includes("welcome.html")){
    window.location.href = "index.html"
  }
})

