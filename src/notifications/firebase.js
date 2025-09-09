// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyATJPQoZ23T6Ck92aKaZeEjKRAgiTeJptk",
  authDomain: "bitlabs-f5cd8.firebaseapp.com",
  projectId: "bitlabs-f5cd8",
  storageBucket: "bitlabs-f5cd8.firebasestorage.app",
  messagingSenderId: "88816377437",
  appId: "1:88816377437:web:feed2d31ad5acf7491f7b4",
  measurementId: "G-X3298G6DT8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const messaging = getMessaging(app);



export const generateToken = async () => {
  const permission=  await Notification.requestPermission();
  console.log(permission);
  if(permission==='granted'){
      const token=await getToken(messaging, 
    { vapidKey: 'BBnqeDJXCXnemJRJZrMV_xbHMLLSuauaOvsxwDlrrSsQFAhkuP63oreGfjoRncoju91ubgRfVDV0iwD59sF2fvI' });
    console.log("Token",token);

  }

}