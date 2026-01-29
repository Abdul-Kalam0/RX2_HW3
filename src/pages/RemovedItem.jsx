import { fetchRemovedItems } from "../actions";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Navbar } from "../components/Navbar";

export const RemovedItem = () => {
  const dispatch = useDispatch();
  const removedItems = useSelector((state) => state.removedItems);

  useEffect(() => {
    dispatch(fetchRemovedItems());
  }, [dispatch]);
  return (
    <>
      <Navbar />
      <div>
        <h1>Removed Items Page</h1>

        <ul>
          {removedItems.map((rmv) => (
            <li key={rmv._id}>
              {rmv.itemName} {rmv.itemQuantity}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
