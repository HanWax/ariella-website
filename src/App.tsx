import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.tsx";
import About from "./pages/About.tsx";
import CV from "./pages/CV.tsx";
import Speaking from "./pages/Speaking.tsx";
import Research from "./pages/Research.tsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<About />} />
        <Route path="cv" element={<CV />} />
        <Route path="speaking" element={<Speaking />} />
        <Route path="research" element={<Research />} />
      </Route>
    </Routes>
  );
}
