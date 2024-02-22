
const userDataInitialState = {
  userData: {},
};
export const authReducer = (state = userDataInitialState, action:any) => {
  const { type, payload } = action;
  console.log("auth flow", payload,userDataInitialState);
  switch (type) {
      case 'USER_DETAILS':
         
              return {
                  ...state,
                  userData: { ...payload }
              };
          
      // case 'logoutDetails':
      //     return {
      //         ...state,
      //         userData: {}
      //     };
      default:
          return state;
  }
};

const serviceInitialState = {
  serviceData: [],
};

export const serviceAddReducer = (state = serviceInitialState, action:any) => {
  const { type, payload } = action;
  console.log("payloadaction",action)
  switch (type) {
    case "SERVICE_DATA_ADDED":
      return {
        ...state,
        serviceData: [...state.serviceData, payload],
      };
    case "DELETE_ITEM":
      const updatedItems = state.serviceData.filter(
        (item, index) => index !== action.payload
      );
      return {
        ...state,
        serviceData: updatedItems,
      };
    default:
      return state;
  }
};

