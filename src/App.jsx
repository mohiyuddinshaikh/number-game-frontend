import { Outlet } from "react-router-dom";
import "./index.css";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <div className="w-screen min-h-screen">
      <Toaster richColors />
      <Outlet />
    </div>
  );
}
