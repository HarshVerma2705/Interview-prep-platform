import axios from "axios";

const api = axios.create({
    baseURL:"http://localhost:3000/api/auth/",
    withCredentials:true  // iski wajah se cookies will be sent with the request
})



export async function register({username,email,password}){
    try {
        const response = await api.post("register",{username,email,password}) //withCredentials:true => cookies will be sent with the request
        return response.data;
    } 
    catch (error) {
        console.log(error);
    }
}

export async function login({email,password}){
    try {
        const response = await api.post("login",{email,password})
        return response.data;
    } 
    catch (error) {
        console.log(error);
    }
}

export async function logout(){
    try {
        const response = await api.post("logout",{})
        return response.data;
    }   
    catch (error) {
        console.log(error);
    }
}

export async function getMe(){
    try {
        const response = await api.get("get-me")
        return response.data;
    } 
    catch (error) {
        throw error;
    }
}
