import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem, removeItem } from "../actions";

export const InventoryForm = () => {
  const dispatch = useDispatch();
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [entryType, setEntryType] = useState("addToStore");
  const handleAddItem = (e) => {
    e.preventDefault();
    if (!itemName || !itemQuantity || !entryType) return;

    if (entryType === "addToStore") {
      dispatch(
        addItem({ itemName, itemQuantity: parseFloat(itemQuantity), entryType })
      );
    } else {
      dispatch(
        removeItem({
          itemName,
          itemQuantity: parseFloat(itemQuantity),
          entryType,
        })
      );
    }
  };
  return (
    <>
      <div>
        <div>
          <label htmlFor="">Item Name</label> <br />
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label htmlFor="">Item Quantity</label> <br />
          <input
            type="number"
            value={itemQuantity}
            onChange={(e) => setItemQuantity(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label htmlFor="">Entry Type</label> <br />
          <select
            value={entryType}
            onChange={(e) => setEntryType(e.target.value)}
          >
            <option value="addToStore">Add Item</option>
            <option value="removeFromStore">Remove Item</option>
          </select>
        </div>
        <br />
        <button onClick={handleAddItem}>Add Item</button>
      </div>
    </>
  );
};
