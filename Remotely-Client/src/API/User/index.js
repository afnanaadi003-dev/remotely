
import axios from "axios";

 const axiosSecure = axios.create({ 
      baseURL : "http://localhost:9090",  
      withCredentials: true,    
 })


export default axiosSecure; 