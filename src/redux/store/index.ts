import {createStore, applyMiddleware} from 'redux';
import {persistStore, persistReducer} from 'redux-persist';
import {thunk} from 'redux-thunk';
import storage from 'redux-persist/lib/storage';
import {createLogger} from 'redux-logger';
import rootReducer from '../combineReducer';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: [],
};
const loggerMiddleware = createLogger();
const persistedReducer = persistReducer(persistConfig, rootReducer);
const store = createStore(
  persistedReducer,
  applyMiddleware(thunk, loggerMiddleware),
);
const persistor = persistStore(store);
export {store, persistor};
