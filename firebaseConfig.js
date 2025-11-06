// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAexvvxv38KzwiJRDivbvSYgAJL892yvfc",
  authDomain: "reportsapp-c7980.firebaseapp.com",
  projectId: "reportsapp-c7980",
  storageBucket: "reportsapp-c7980.appspot.com",
  messagingSenderId: "668679204511",
  appId: "1:668679204511:web:d93fdd74ee50648fe03caa",
  measurementId: "G-1NLQNWJ9G7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs, doc, updateDoc, deleteDoc };
