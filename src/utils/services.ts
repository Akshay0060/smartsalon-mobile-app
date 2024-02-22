import axios from 'axios';
// import { store } from "../Redux/store/store";
const BASE_URL = 'https://app.smartsalon.in/';
// const BASE_URL = 'http://192.168.2.203:4002/';
// const authToken = store.getState()
// const token=authToken.authReducer.userData

const instance = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'X-Custom-Header': 'foobar', // Custom headers if needed
    'Content-Type': 'application/json', // Sample content type header
    // 'Authorization': `Bearer ${"token"}`
  },
});
const setAuthorizationToken = (auth_token: string) => {
  console.log('token', auth_token);
  if (auth_token) {
    instance.defaults.headers.common['Authorization'] = `Bearer ${auth_token}`;
  }
};
const postApiData = (
  endpoint: string,
  apidata: any,
  success: any,
  failur: any,
) => {
  {
    console.log('EMAILDATA', apidata);
  }
  instance
    .post(endpoint, apidata)
    .then(res => {
      console.log('otpresponse', res);
      success(res?.data?.data);
    })
    .catch(error => {
      console.log('databaase', error);
      // failur(error)
    });
};
const getApiCall = (endpoint: string, success, failur) => {
  console.log('apidata', endpoint);
  instance
    .get(endpoint)
    .then(res => {
      console.log('checkresponse', res?.data.data);
      success(res?.data?.data);
    })
    .catch(error => {
      // failur(error)
      console.log('errorgetapi', error);
    });
};
export {postApiData, getApiCall, setAuthorizationToken};
