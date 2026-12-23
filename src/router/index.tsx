import { createBrowserRouter } from "react-router";
import { RootLayout } from "../layaouts/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <div>Inicio</div>,
      },
      {
        path: "celulares",
        element: <div>Celulares</div>,
      },

      {
        path: "nosotros",
        element: <div>Sobre Nosotros</div>,
      },
    ],
  },
]);
