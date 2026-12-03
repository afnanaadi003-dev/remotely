
import axios from "axios";

 const axiosSecure = axios.create({ 
      
      withCredentials: true,    
 })


export default axiosSecure; 