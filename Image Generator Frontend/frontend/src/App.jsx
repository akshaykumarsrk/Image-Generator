import { useState } from "react";
import UploadBox from "./components/UploadBox";
import CaptionCard from "./components/CaptionCard";

function App() {
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
      
      <div className="backdrop-blur-lg bg-white/20 p-8 rounded-2xl shadow-2xl w-[400px] text-center">
        
        <h1 className="text-3xl font-bold text-white mb-4">
          AI Image Caption Generator
        </h1>

        <UploadBox setCaption={setCaption} setLoading={setLoading} />

        {loading && (
          <p className="text-white mt-4 animate-pulse">Generating caption...</p>
        )}

        {caption && <CaptionCard caption={caption} />}
      </div>

    </div>
  );
}

export default App;