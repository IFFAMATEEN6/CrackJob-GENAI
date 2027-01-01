import axios from 'axios'

const normalizeEmail = (email = "") => email.trim().toLowerCase()

const api  = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
    withCredentials: true
})

export async function register(name, email, password){
    try {
        const response = await api.post('/api/auth/register', {
            name: name.trim(),
            email: normalizeEmail(email),
            password
        })
        return response.data
    } catch (error) {
        console.error(error)
        throw error
    }
}

export async function login(email, password){
    try {
        const response = await api.post('/api/auth/login', {
            email: normalizeEmail(email),
            password
        })
        return response.data
    } catch (err) {
        console.error(err)
        throw err
    }
}

export async function logout(){
    try {
        const response = await api.post('/api/auth/logout')
        return response.data
    } catch (err) {
        console.error(err)
        throw err
    }
}

export async function getMe(){
    try {
        const response = await api.get('/api/auth/get-me')
        return response.data
    } catch (err) {
        console.error(err)
        throw err
    }
}    