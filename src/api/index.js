import axios from 'axios';

export default axios.create({
    baseURL: 'https://dummyjson.com',
    timeout: 10000,
});
