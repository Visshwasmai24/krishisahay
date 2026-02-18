import { useState } from "react";

function DiseaseDetection() {

  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handlePredict = async () => {

    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(
      "http://localhost:8080/api/disease/predict",
      {
        method: "POST",
        body: formData
      }
    );

    const data = await response.json();
    setResult(data);
  };

  return (
    <div className="space-y-8">

      <h1 className="text-4xl font-bold">
        Disease Detection
      </h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="block"
      />

      <button
        onClick={handlePredict}
        className="bg-green-600 px-6 py-3 rounded-lg mt-4"
      >
        Analyze Plant
      </button>

      {result && (
        <div className="bg-[#16241C] p-6 rounded-xl border border-green-500/20">
          <h2 className="text-2xl font-bold text-green-400">
            {result.prediction}
          </h2>
          <p className="text-gray-400 mt-2">
            Confidence: {result.confidence}%
          </p>
        </div>
      )}

    </div>
  );
}

export default DiseaseDetection;