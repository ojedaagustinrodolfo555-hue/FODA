// Centraliza la configuración e inicialización de Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBQ73GnOApmZ7XBi5Mdj2RjOj0vzrxFU7k",
  authDomain: "domotica-foda.firebaseapp.com",
  databaseURL: "https://domotica-foda-default-rtdb.firebaseio.com",
  projectId: "domotica-foda",
  storageBucket: "domotica-foda.firebasestorage.app",
  messagingSenderId: "149996934675",
  appId: "1:149996934675:web:5bb32d55c9f21511be91e6",
  measurementId: "G-3NN0S855BK"
};

// Inicializar app una sola vez
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

export { app, auth, database };