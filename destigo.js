let keyList = document.querySelectorAll('.keys p');
console.log(keyList);


keyList.forEach((key) => {

    key.addEventListener("click", function () {
        for (let i = 0; i < keyList.length; i++) {
            keyList[i].classList.remove("keyIndicator");

        }
        ;
        key.classList.toggle("keyIndicator");

    });

});
let cardGallery = document.querySelector(".cardGallery");
let browse = document.querySelector(".browse");
let hotelKeys = document.querySelectorAll(".hotels");
let browserkey = document.querySelector('.browserKey');

hotelKeys.forEach((keys) => {
    keys.addEventListener("click", function () {
        browse.style.display = "none";
        cardGallery.style.display = "grid";
    });

});
browserkey.addEventListener("click", function () {
    browse.style.display = "flex";
    cardGallery.style.display = "none";
});

let hearts = document.querySelectorAll('.heart-1 ');
hearts.forEach((heart) => {
    heart.addEventListener("click", function () {
        heart.classList.toggle("coloredHeart");
    });

});

let dropDown = document.querySelector(".links");
let dropBtn = document.querySelector(".dropBtn");
let spanList = document.querySelectorAll(".dropBtn span");
dropBtn.addEventListener("click", () => {
    dropDown.classList.toggle("hide");
    console.log('it is hidden');
    console.log(dropDown.classList);
    console.log(dropDown);
    dropBtn.classList.toggle('btnInv');
    spanList.forEach((span) => {
        span.classList.toggle('spanInv');
    });

    console.log(spanList);
});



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

function getAuthState() {
    return new Promise((resolve, reject) => {
        const authStateListener = (user) => {
            resolve(!!user);
        
        };

        auth.onAuthStateChanged(authStateListener);

        return () => {
            auth.offAuthStateChanged(authStateListener);
        };
    });
}

let nav_menu = document.querySelector('.nav__menu');
let nav_menu_btn = document.querySelector('.nav__menu-btn');