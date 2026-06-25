import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyB4D5LOKyTFMg80UcWxMSk_pKzia7QlLIg",
    authDomain: "right-app-10194.firebaseapp.com",
    projectId: "right-app-10194",
    storageBucket: "right-app-10194.firebasestorage.app",
    messagingSenderId: "472816431846",
    appId: "1:472816431846:web:16893e2302ba003afec127",
    measurementId: "G-CNG6FS36CK"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);