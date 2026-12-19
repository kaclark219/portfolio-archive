import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home/Home";

function App() {
  return (
    <Routes>
      {/* Single mount so case-study URLs don't remount the horizontal shelf */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
