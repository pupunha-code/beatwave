import axios from "axios"

const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production'
    ? process.env.NEXT_PUBLIC_API_PRODUCTION_URL
    : process.env.NEXT_PUBLIC_API_LOCAL_URL,
  withCredentials: true,
})

export default api
