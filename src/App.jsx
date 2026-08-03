import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Roadmap from "./pages/Roadmap";
import Glossary from "./pages/Glossary";
import ChapterExample from "./pages/ChapterExample";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/glossary" element={<Glossary />} />
        <Route path="/chapters/example-chapter" element={<ChapterExample />} />
      </Route>
    </Routes>
  );
}
