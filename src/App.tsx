import { BrowserRouter, Routes, Route } from "react-router-dom";
import GlobalBackground from "./components/common/GlobalBackGround";
import LogoLoading from "./components/common/LogoLoading";
import Overview from "./pages/Overview";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <GlobalBackground />
              <LogoLoading />
            </>
          }
        />

        <Route path="/overview" element={<Overview />} />

        <Route path="*" element={<LogoLoading />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
