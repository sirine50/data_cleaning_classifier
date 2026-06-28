import React, { useState } from 'react';
import "axios"
import { Upload, BarChart3, ThumbsUp, ThumbsDown, MessageSquare, RefreshCw } from 'lucide-react';
import axios from 'axios';

export default function App() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState(null); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  };

  
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a csv file")
      return;
    }

    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file)

      const res = await axios.post("http://127.0.0.1:8000/upload", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }); 
      
      setData(res.data)
      
    } catch (error) {
      setError(error.response?.data?.detail || 'An error occurred during upload.')
    } finally {
      setLoading(false)
    }
   
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg text-white">
              <BarChart3 size={20} />
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              InsightAI Sentiment Dashboard
            </span>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-800 text-slate-400 rounded-full border border-slate-700">
            v1.0.0 — Production
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <section className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 backdrop-blur">
          <h2 className="text-xl font-bold mb-2">Upload Reviews File</h2>
          <p className="text-slate-400 text-sm mb-6">Upload a standard raw .csv feedback file containing a 'Review_Text' column to trigger our batch ML pipeline.</p>
          
          <form onSubmit={handleUpload} className="flex flex-col md:flex-row items-center gap-4">
            <label className="w-full md:flex-1 flex flex-col items-center justify-center h-32 border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-xl cursor-pointer bg-slate-900/50 hover:bg-slate-900 transition-all group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                <Upload className="text-slate-500 group-hover:text-indigo-400 mb-2 transition-colors" size={28} />
                <p className="text-sm text-slate-300 font-medium">
                  {file ? <span className="text-indigo-400 font-semibold">{file.name}</span> : "Click to select feedback file"}
                </p>
                <p className="text-xs text-slate-500 mt-1">Accepts raw .csv formats only</p>
              </div>
              <input type="file" accept=".csv" onChange={handleFileChange} className="hidden" />
            </label>

            <button 
              type="submit"
              disabled={!file || loading}
              className="w-full md:w-auto h-12 px-8 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/10 transition-all flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : "Analyze Dataset"}
            </button>
          </form>
        </section>

        {data && (
          <div className="space-y-8 animate-fade-in">
            {/* KPI Analytics Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="bg-slate-800/40 border border-slate-800 p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Evaluated</p>
                  <h3 className="text-3xl font-bold mt-1 text-slate-100">{data.total_reviews}</h3>
                </div>
                <div className="p-3 bg-slate-900 text-indigo-400 rounded-lg border border-slate-800"><MessageSquare size={20} /></div>
              </div>

              <div className="bg-slate-800/40 border border-slate-800 p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Positive Sentiment</p>
                  <h3 className="text-3xl font-bold mt-1 text-emerald-400">{data.summary?.Positive || 0}</h3>
                </div>
                <div className="p-3 bg-slate-900 text-emerald-400 rounded-lg border border-slate-800"><ThumbsUp size={20} /></div>
              </div>

              <div className="bg-slate-800/40 border border-slate-800 p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Negative Sentiment</p>
                  <h3 className="text-3xl font-bold mt-1 text-rose-400">{data.summary?.Negative || 0}</h3>
                </div>
                <div className="p-3 bg-slate-900 text-rose-400 rounded-lg border border-slate-800"><ThumbsDown size={20} /></div>
              </div>
            </section>

            <section className="bg-slate-800/30 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur">
              <div className="p-6 border-b border-slate-800">
                <h3 className="text-lg font-bold">Processed Stream Records</h3>
                <p className="text-xs text-slate-400 mt-1">Real-time inference matrix outputs compiled directly from your Scikit-Learn Pipeline.</p>
              </div>
              <div className="overflow-x-auto max-h-[500px]">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-900/70 text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-800 sticky top-0 z-10 backdrop-blur">
                    <tr>
                      <th className="px-6 py-4">Original Input Review Text</th>
                      <th className="px-6 py-4 w-40 text-center">Predicted Sentiment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {data.reviews?.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/20 transition-colors">
                        <td className="px-6 py-4 text-sm text-slate-300 max-w-xl truncate">{item.clean_reviews}</td>
                        <td className="px-6 py-4 text-center">
                          <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-semibold border ${
                            item.sentiments === "Positive" 
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                              : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                          }`}>
                            {item.sentiments}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}