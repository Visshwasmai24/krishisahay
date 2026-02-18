import { useState } from "react";
import { recommendCrop } from "../services/api";

function CropAdvisor() {
  const [form, setForm] = useState({
    location: "",
    soilType: "",
    season: "",
    waterAvailability: "",
    landSize: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const data = await recommendCrop(form);
    setResult(data);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Crop Advisor</h1>

      <div className="bg-[#1E2A22] p-6 rounded-xl mb-6">
        <div className="grid grid-cols-2 gap-4">

          <input name="location" placeholder="Location"
            className="p-2 bg-[#121B16] rounded"
            onChange={handleChange} />

          <input name="soilType" placeholder="Soil Type (Black/Loamy)"
            className="p-2 bg-[#121B16] rounded"
            onChange={handleChange} />

          <input name="season" placeholder="Season (Kharif/Rabi)"
            className="p-2 bg-[#121B16] rounded"
            onChange={handleChange} />

          <input name="waterAvailability" placeholder="Water (Low/Medium/High)"
            className="p-2 bg-[#121B16] rounded"
            onChange={handleChange} />

          <input name="landSize" type="number" placeholder="Land Size (acres)"
            className="p-2 bg-[#121B16] rounded"
            onChange={handleChange} />

        </div>

        <button
          className="mt-4 bg-green-600 px-4 py-2 rounded"
          onClick={handleSubmit}>
          Get Recommendation
        </button>
      </div>

      {result && (
        <div className="bg-[#1E2A22] p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">
            Recommended Crop: {result.cropName}
          </h2>
          <p>Suitability Score: {result.suitabilityScore}%</p>
          <p>Risk Level: {result.riskLevel}</p>
          <p>Expected Yield: {result.expectedYield}</p>
          <p>Estimated Profit: {result.estimatedProfit}</p>
        </div>
      )}
    </div>
  );
}

export default CropAdvisor;