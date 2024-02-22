import {getApiCall, postApiData} from '@smartsalon/utils/services';
export const addProduct = (
  productData: any,
  quantity: number,
  setProductformdetail,
) => {
  const endpoint = 'user/addProductToCart';
  const data = {
    productId: productData._id,
    quantity: quantity,
  };
  return (dispatch: any, getState: any) => {
    postApiData(
      endpoint,
      data,
      (response: any) => {
        console.log('bodyresp', response);
        getApiCall(
          'user/getCartDetails',
          (callBack: any) => {
            setProductformdetail(callBack[0].products);
            console.log('navbar', callBack[0].products);
            if (callBack) {
              // setShimmerLoader(false);
            }
          },
          (error: any) => console.log('error', error),
        );
      },
      (error: any) => console.log('error', error),
    );
  };
};

export const authActions = (userEmail: string) => {
  console.log('authaction', userEmail);
  return (dispatch: any, getState: any) => {
    const data = {
      email: userEmail,
    };
    postApiData(
      '/user/sendOtp',
      data,
      (res: any) => {
        console.log('otpcoming', res);
      },
      (error: any) => {
        console.log('otpverification', error);
      },
    );
    // dispatch({type:"authReducer",payload:userEmail})
  };
};
export const userAuthDetails = (phoneNo: any) => {
  return (dispatch: any, getState: any) => {
    dispatch({type: 'USER_DETAILS', payload: phoneNo});
  };
};

export const addServices = (item: any) => {
  console.log('item data coming', item);
  return (dispatch: any, getState: any) => {
    dispatch({type:'SERVICE_DATA_ADDED', payload: item});
  };
};


// remove product from cart action
export const removeProductCart=(productId,setProductformdetail)=>{
  const endpoint = 'user/removeFromCart';
  const data = {
    productId:productId,
  };
      return(dispatch:any,getState:any)=>{
        postApiData(endpoint,data,(resp:any)=>{
           console.log("responsdatadelete",resp)
           getApiCall(
            'user/getCartDetails',
            (callBack: any) => {
              setProductformdetail(callBack[0].products);
              console.log('navbar', callBack[0].products);
              if (callBack) {
                // setShimmerLoader(false);
              }
            },
            (error: any) => console.log('error', error),
          );
        },(error:any)=>{

        })
      }
}