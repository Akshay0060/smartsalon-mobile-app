import { combineReducers } from "redux";
import { authReducer } from "../reducers";
import { serviceAddReducer } from "../reducers";

const rootReducer=combineReducers({
    authReducer:authReducer,
    addServicesReducer:serviceAddReducer
    
})
export default rootReducer;