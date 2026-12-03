import axios from "axios";

const axiosPublic = axios.create({
  baseURL:
    "http://localhost:9090",
});
const useAxiosPublic = () => {
  return axiosPublic;
};

export default useAxiosPublic;
