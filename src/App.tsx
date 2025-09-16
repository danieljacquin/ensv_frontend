import { RouterProvider } from "react-router-dom";
import { router } from "./router/router";
import { TanStackProvider } from "./plugins/TanStackProvider";
import { Provider } from "react-redux";
import store from "./redux/store";

export const App = () => {
  return (
    <>
      <Provider store={store}>
        <TanStackProvider>
          <RouterProvider router={router} />
        </TanStackProvider>
      </Provider>
    </>
  );
};
