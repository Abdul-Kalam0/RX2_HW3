const initialState = {
  inventory: [],
  removedItems: [],
  remainingItems: [],
};

export const InventoryReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_ITEM_SUCCESS":
      return {
        ...state,
        inventory: [...state.inventory, action.payload],
      };

    case "REMOVE_ITEM_SUCCESS":
      return {
        ...state,
        removedItems: [...state.removedItems, action.payload],
      };

    case "FETCH_INVENTORY_SUCCESS":
      return {
        ...state,
        inventory: action.payload,
      };

    case "FETCH_REMOVED_ITEMS_SUCCESS":
      return {
        ...state,
        removedItems: action.payload,
      };

    case "FETCH_REMAINING_ITEMS_SUCCESS":
      return {
        ...state,
        remainingItems: action.payload,
      };

    default:
      return state;
  }
};
