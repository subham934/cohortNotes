import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://dummyjson.com'
});

instance.interceptors.request.use(
  (config) => { 
    console.log('Request config:', config);
    return config
 },
  error => {
    console.error(error);
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response) =>{
     console.log('Response:', response);
     return response;
  },
  error => {
    console.error(error);
    return Promise.reject(error);
  }
);

export default instance;