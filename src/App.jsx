import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Roadmap from "./pages/Roadmap";
import Glossary from "./pages/Glossary";
import Chapter0_0 from "./pages/chapters/Chapter0_0";
import Chapter0_1 from "./pages/chapters/Chapter0_1";
import Chapter0_2 from "./pages/chapters/Chapter0_2";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/glossary" element={<Glossary />} />
        <Route path="/chapters/0-0-absolute-basics" element={<Chapter0_0 />} />
        <Route path="/chapters/0-1-atoms-bonds" element={<Chapter0_1 />} />
        <Route path="/chapters/0-2-organic-chemistry-essentials" element={<Chapter0_2 />} />
      </Route>
    </Routes>
  );
}
