function AdminDashboard() {
  return (
    <div className="space-y-10">

      <h1 className="text-4xl font-bold">
        AI System Overview
      </h1>

      <div className="grid grid-cols-4 gap-8">

        <div className="bg-[#1E293B] p-6 rounded-xl border border-blue-500/20">
          <p className="text-gray-400">Active Model</p>
          <h2 className="text-3xl font-bold text-blue-400 mt-3">
            DiseaseModel v1
          </h2>
        </div>

        <div className="bg-[#1E293B] p-6 rounded-xl border border-green-500/20">
          <p className="text-gray-400">Accuracy</p>
          <h2 className="text-3xl font-bold text-green-400 mt-3">
            92%
          </h2>
        </div>

        <div className="bg-[#1E293B] p-6 rounded-xl border border-yellow-500/20">
          <p className="text-gray-400">Total Predictions</p>
          <h2 className="text-3xl font-bold text-yellow-400 mt-3">
            1,248
          </h2>
        </div>

        <div className="bg-[#1E293B] p-6 rounded-xl border border-red-500/20">
          <p className="text-gray-400">Model Status</p>
          <h2 className="text-3xl font-bold text-red-400 mt-3">
            Running
          </h2>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;