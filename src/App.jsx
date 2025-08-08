import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/protectedRoute";
import { allRoutes } from "./utils/routeConfig";
import "./App.css";
import PublicRoute from "./components/publicRoute";

function App() {
  const isAuthenticated = false;
  return (
    <>
      <BrowserRouter>
        <Routes>
          {allRoutes.map(({ path, component, protect }) => {
            return (
              <Route
                path={path}
                element={
                  protect ? (
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                      {component}{" "}
                    </ProtectedRoute>
                  ) : (
                    <PublicRoute>{component}</PublicRoute>
                  )
                }
                key={path}
              />
            );
          })}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
