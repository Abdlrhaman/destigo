const firebaseConfig = {
  apiKey: "AIzaSyDJxpnVjw2XAa6RVqiZ1ldIfLYb--na-hw",
  authDomain: "destigo-84de1.firebaseapp.com",
  databaseURL: "https://destigo-84de1-default-rtdb.firebaseio.com",
  projectId: "destigo-84de1",
  storageBucket: "destigo-84de1.appspot.com",
  messagingSenderId: "236121183205",
  appId: "1:236121183205:web:00091153ae1cc995fb950c",
  measurementId: "G-6PXHEGRBCC",
};
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const firestore = firebase.firestore();

function signUp() {
  var registerBtn = document.querySelector(".register-button");

  registerBtn.addEventListener("click", () => {
    var email = document.getElementById("email");
    var password = document.getElementById("password");
    var username = document.getElementById("username");

    const promise = auth
      .createUserWithEmailAndPassword(email.value, password.value)
      .then(() => {
        showToast("User registered successfully");
        navigateToHomepage();
      });
    promise.then(() => {
      firestore
        .collection("users")
        .doc(username.value)
        .set({
          username: username.value,
          email: email.value,
          password: password.value,
        })
        .then(() => {
          showToast("User registered successfully");
          navigateToHomepage();
        })
        .catch((error) => {
          showToast(error.message);
        });
    });
    promise.catch((e) => alert(e.message));
  });
}

signUp();

function showToast(message) {
  alert(message);

  var user = {
    name: username.value,
    Email: email.value,
  };

  localStorage.setItem("user", JSON.stringify(user));
}

function navigateToHomepage() {
  window.location.assign("login.html");
}

// function showToast(message) {
//     const toastElement = document.getElementById('custom-toast');
//     const toastMessageElement = document.getElementById('toast-message');
//     toastMessageElement.innerText = message;
//
//     toastElement.classList.remove('hidden');
//
//     setTimeout(() => {
//         toastElement.classList.add('hidden');
//     }, 3000);
// }
