import { createContext, useEffect, useState } from "react"
import {
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth"
import { auth } from "../firebase/config"


export const AuthContext = createContext(null);


export const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    // Register feature
    const signUp = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    //Login feature
    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    //Logout feature
    const logout = () => {
        return signOut(auth)
    }


    // Listen for auth state changes
   useEffect(() => {
  setLoading(true); // Start loading

  const unsubscribe = onAuthStateChanged(
    auth,
    (currentUser) => {
      // This runs when auth state changes (user logs in/out)
      console.log('Auth state changed:', currentUser);
      setUser(currentUser);
      setLoading(false);
    },
    (error) => {
      // This runs if there's an error in the auth listener
      console.error('Auth state error:', error);
      setLoading(false);
    }
  );

  // Cleanup subscription on unmount
  return unsubscribe;
}, []);


    return (
        <AuthContext.Provider value={{ user, loading, signUp, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

