import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import AllRooms from "../pages/AllRooms";
import Play from "../pages/Play";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <AllRooms /> },
      { path: "/play/:roomName", element: <Play /> },
    ],
  },
]);

export default router;
