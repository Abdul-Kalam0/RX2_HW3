import { createStore, applyMiddleware } from "redux";
import { InventoryReducer } from "./reducers";
import { thunk } from "redux-thunk";

export const store = createStore(InventoryReducer, applyMiddleware(thunk));
