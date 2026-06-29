import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ManualQuiz from "./pages/ManualQuiz";
import VoiceQuiz from "./pages/VoiceQuiz";
import Summary from "./pages/Summary";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/manual-quiz" element={<ManualQuiz />} />

        <Route path="/voice-quiz" element={<VoiceQuiz />} />

        <Route path="/summary" element={<Summary />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;