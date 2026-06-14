
const firebaseConfig = {
    apiKey: "AIzaSyDJxpnVjw2XAa6RVqiZ1ldIfLYb--na-hw",
    authDomain: "destigo-84de1.firebaseapp.com",
    databaseURL: "https://destigo-84de1-default-rtdb.firebaseio.com",
    projectId: "destigo-84de1",
    storageBucket: "destigo-84de1.appspot.com",
    messagingSenderId: "236121183205",
    appId: "1:236121183205:web:00091153ae1cc995fb950c",
    measurementId: "G-6PXHEGRBCC"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

function signIn(){
    var loginBtn=document.querySelector('.login-button');

    loginBtn.addEventListener('click',()=>{

        var email=document.getElementById('email');
        var password= document.getElementById('password');
     
        const promise = auth.signInWithEmailAndPassword(email.value,password.value);
        promise.catch(e=>showToast(e.message));
        promise.then(()=>{
            navigateToHomepage();       
        })

    })
}
signIn()

function showToast(message) {
    alert(message);
}

function navigateToHomepage() {
    window.location.assign('destigo.html');

}
