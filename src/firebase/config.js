import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "TU_API_KEY",
    authDomain: "tu-app.firebaseapp.com", 
    projectId: "tu-app",
    storageBucket: "tu-app.appspot.com",
    messagingSenderId: "123456789",
    appId: "tu-app-id"
};

// Inicializas la app y la guardas en una constante
const app = initializeApp(firebaseConfig); 

//  app para inicializar Firestore y lo exportas
export const db = getFirestore(app);