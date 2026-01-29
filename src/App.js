import { Navbar } from "./components/Navbar";
import { InventoryForm } from "./pages/InventoryForm";
import "./styles.css";

export default function App() {
  return (
    <div className="">
      <Navbar />
      <h1>Inventory</h1>
      <InventoryForm />
    </div>
  );
}
