export const addItem = (entry) => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/add-to-store",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(entry),
      }
    );

    const data = await response.json();

    if (data.success === true) {
      dispatch({ type: "ADD_ITEM_SUCCESS", payload: data.data });
    }
  } catch (error) {
    console.error("Error Adding item", error);
  }
};

export const removeItem = (entry) => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/remove-from-store",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(entry),
      }
    );

    const data = await response.json();

    if (data.success === true) {
      dispatch({ type: "REMOVE_ITEM_SUCCESS", payload: data.data });
    }
  } catch (error) {
    console.error("Error Removing item", error);
  }
};

export const fetchInventory = () => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/storage-items",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    if (data) {
      dispatch({
        type: "FETCH_INVENTORY_SUCCESS",
        payload: data,
      });
    }
  } catch (error) {
    console.error("Error fetching inventory: ", error);
  }
};

export const fetchRemovedItems = () => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/dispatched-from-store",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (data) {
      dispatch({ type: "FETCH_REMOVED_ITEMS_SUCCESS", payload: data });
    }
  } catch (error) {
    console.error("Error fetching removed items", error);
  }
};
