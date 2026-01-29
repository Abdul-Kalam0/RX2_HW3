import { fetchInventory } from "../actions";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Navbar } from "../components/Navbar";

export const Inventory = () => {
  const dispatch = useDispatch();
  const inventory = useSelector((state) => state.inventory);

  useEffect(() => {
    dispatch(fetchInventory());
  }, [dispatch]);
  return (
    <>
      <Navbar />
      <div>
        <h1>Inventory Page</h1>

        <ul>
          {inventory.map((inv) => (
            <li key={inv._id}>
              {inv.itemName} {inv.itemQuantity}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
