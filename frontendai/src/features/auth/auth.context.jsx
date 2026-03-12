import { createContext, useState } from "react";
export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    return (
        <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
            {children}
        </AuthContext.Provider>
    )
}


// authProvider kya karta hai ?
// authProvider ek context provider hai jo user and loading state ko manage karta hai
// iska kaam hai ki api call ko handle karna and state ko update karna
//usecontext ka istemaal karke kahi pebhi ye login ko accesss kar sakte hai