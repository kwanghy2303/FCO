"use client";
import { useState } from "react";
import { calculateOVR } from "../lib/tinhchiso";
import { positionWeights } from "../lib/chiso";

export default function Home() {
  const [position, setPosition] = useState<keyof typeof positionWeights>("CB");
  const [stats, setStats] = useState<Record<string, number>>({});
  const [ovr, setOvr] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string>("");
  const [showGuide, setShowGuide] = useState(false);
  const weights = positionWeights[position];

  const getOVRColor = (rating: number) => {
    if (rating >= 90) return "text-purple-600";
    if (rating >= 85) return "text-blue-600";
    if (rating >= 80) return "text-green-600";
    if (rating >= 75) return "text-yellow-500";
    if (rating >= 70) return "text-orange-500";
    return "text-red-500";
  };

  const handleCalculate = () => {
    setError("");
    setIsCalculating(true);
    
    // Kiểm tra xem có đủ dữ liệu không
    const requiredStats = Object.keys(weights);
    const missingStats = requiredStats.filter(stat => !stats[stat] || stats[stat] <= 0);
    
    if (missingStats.length > 0) {
      setError(`Vui lòng nhập đầy đủ các chỉ số: ${missingStats.join(", ")}`);
      setIsCalculating(false);
      return;
    }

    // Hiệu ứng xoay trong 2 giây
    setTimeout(() => {
      const result = calculateOVR(position, stats);
      setOvr(result);
      setIsCalculating(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10 w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <h1 className="text-5xl font-black text-white">OVR FCONLINE</h1>
            <button
              onClick={() => setShowGuide(!showGuide)}
              className="group relative"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-cyan-500/25">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            </button>
          </div>
          <p className="text-gray-400 text-xl font-light">Tính toán chỉ số tổng thể cầu thủ</p>
        </div>

        {/* Guide Modal */}
        {showGuide && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white"></h2>
                <button
                  onClick={() => setShowGuide(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                  <h3 className="text-lg font-semibold text-white mb-4">🎯 Cách tính OVR</h3>
                  <p className="text-gray-300 mb-4">
                  Mình đã sắp xếp các chỉ số theo vị trí từ cao xuống thấp để đào tạo, AE muốn tăng chỉ số thì nhập chỉ số của cầu thủ muốn đào tạo rồi nâng theo bảng đào tạo trong game là được.
                  </p>
                  </div>
                </div>
              </div>
            </div>
        )}

        {/* Main Card */}
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-800 p-8">
          {/* Position Selector */}
          <div className="mb-8">
            <label className="block text-white text-lg font-semibold mb-3 tracking-wide">VỊ TRÍ</label>
            <div className="relative">
              <select
                value={position}
                onChange={(e) => setPosition(e.target.value as keyof typeof positionWeights)}
                className="w-full px-5 py-3.5 bg-gray-800/80 border border-gray-600/50 rounded-lg text-white text-base font-medium focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 transition-all duration-300 hover:bg-gray-700/80 hover:border-gray-500 appearance-none cursor-pointer"
              >
                {Object.keys(positionWeights).map((pos) => (
                  <option key={pos} value={pos} className="bg-gray-800 text-white font-semibold font-medium">
                    {pos}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Stats Input */}
          <div className="mb-8">
            <h3 className="text-white text-xl font-bold mb-6">Nhập chỉ số</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.keys(weights).map((attr) => (
                <div key={attr} className="group">
                  <label className="block text-gray-300 text-sm font-medium mb-3 group-hover:text-white transition-colors">
                    {attr}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={stats[attr] ?? ""}
                    onChange={(e) =>
                      setStats({
                        ...stats,
                        [attr]: Number(e.target.value),
                      })
                    }
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 hover:bg-gray-750 hover:border-gray-600 group-hover:shadow-lg group-hover:shadow-cyan-500/10"
                    placeholder="0"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-xl text-red-200 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            </div>
          )}

          {/* Calculate Button */}
          <div className="text-center mb-8">
            <button
              onClick={handleCalculate}
              disabled={isCalculating}
              className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg rounded-xl hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
            >
              {isCalculating ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang tính...
                </span>
              ) : (
                "🚀 Tính OVR"
              )}
            </button>
          </div>

          {/* OVR Display */}
          {ovr !== null && (
            <div className="text-center">
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-xl">
                <p className="text-gray-300 text-2xl mb-4 font-medium">CHỈ SỐ TỔNG</p>
                <p className={`text-7xl font-black ${getOVRColor(ovr)} mb-6`}>
                  {ovr}
                </p>
                <div className="w-64 h-4 bg-gray-700 rounded-full mx-auto overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ease-out ${
                      ovr >= 90 ? "bg-gradient-to-r from-purple-500 to-pink-500" :
                      ovr >= 85 ? "bg-gradient-to-r from-blue-500 to-purple-500" :
                      ovr >= 80 ? "bg-gradient-to-r from-green-500 to-blue-500" :
                      ovr >= 75 ? "bg-gradient-to-r from-yellow-500 to-green-500" :
                      ovr >= 70 ? "bg-gradient-to-r from-orange-500 to-yellow-500" :
                      "bg-gradient-to-r from-red-500 to-orange-500"
                    }`}
                    style={{ width: `${Math.min(100, (ovr / 99) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Made with ❤️ by Nguyen Quang Huy
          </p>
        </div>
      </div>
    </main>
  );
}
