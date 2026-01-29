import { fetchInventory, fetchRemovedItems } from "../actions";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { Navbar } from "../components/Navbar";

export const RemainingItem = () => {
  const dispatch = useDispatch();
  const inventory = useSelector((state) => state.inventory);
  const totalInventory = inventory.reduce(
    (acc, curr) => acc + curr.itemQuantity,
    0
  );

  const removedItems = useSelector((state) => state.removedItems);
  const totalRemovedItem = removedItems.reduce(
    (acc, curr) => acc + curr.itemQuantity,
    0
  );
  useEffect(() => {
    dispatch(fetchInventory());
    dispatch(fetchRemovedItems());
  }, [dispatch]);
  return (
    <>
      <Navbar />
      <div>
        <h1>Remaining Items in Inventory</h1>
        <p>Inventory total: {totalInventory - totalRemovedItem}</p>
      </div>
    </>
  );
};
