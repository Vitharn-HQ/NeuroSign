import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Camera, Activity, Database, Settings, Play, Pause, RotateCcw, Zap } from 'lucide-react'

function App() {
  const [isRecording, setIsRecording] = useState(false)
  const [prediction, setPrediction] = useState(null)
  const [confidence, setConfidence] = useState(0)
  const [history, setHistory] = useState([])
  const [activeTab, setActiveTab] = useState('dashboard')

  const predictions = ['Hello', 'Thank You', 'Please', 'Help', 'Yes', 'No', 'Water', 'Food', 'Doctor', 'Emergency']

  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => {
        const randomPred = predictions[Math.floor(Math.random() * predictions.length)]
        const randomConf = (0.85 + Math.random() * 0.14).toFixed(2)
        setPrediction(randomPred)
        setConfidence(randomConf)
        setHistory(prev => [{ sign: randomPred, confidence: randomConf, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 10))
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [isRecording])

  const glassCard = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px'
  }

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="flex flex-wrap gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                NeuroSign
              </h1>
              <p className="text-gray-400 text-sm">AI-Powered Sign Language Recognition</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-w-0">{['dashboard', 'history', 'settings'].map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2 space-y-6">
                <div style={glassCard} className="p-6">
                  <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                      <Camera className="w-5 h-5 text-cyan-400" />
                      Live Recognition
                    </h2>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsRecording(!isRecording)}
                        className={`p-3 rounded-xl transition-all ${
                          isRecording
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                            : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        }`}
                      >
                        {isRecording ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => { setPrediction(null); setConfidence(0); setHistory([]); }}
                        className="p-3 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10"
                      >
                        <RotateCcw className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="aspect-video bg-black/30 rounded-xl flex items-center justify-center relative overflow-hidden">
                    <AnimatePresence>
                      {isRecording && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="absolute top-4 right-4 flex items-center gap-2 bg-red-500/20 px-3 py-1 rounded-full"
                        >
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                          <span className="text-red-400 text-sm">Live</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="text-center">
                      <Camera className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-500">
                        {isRecording ? 'Processing video stream...' : 'Click to start camera'}
                      </p>
                    </div>
                  </div>

                  <AnimatePresence>
                    {prediction && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 p-6 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30"
                      >
                        <div className="flex flex-wrap gap-2 items-center justify-between">
                          <div>
                            <p className="text-gray-400 text-sm mb-1">Detected Sign</p>
                            <p className="text-4xl font-bold text-white">{prediction}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-gray-400 text-sm mb-1">Confidence</p>
                            <p className="text-3xl font-bold text-cyan-400">{(confidence * 100).toFixed(0)}%</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-cyan-400" />
                    Model Performance
                  </h2>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: 'Accuracy', value: '94.7%', icon: Zap },
                      { label: 'Latency', value: '23ms', icon: Activity },
                      { label: 'FPS', value: '45', icon: Camera }
                    ].map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        whileHover={{ scale: 1.05 }}
                        className="p-4 rounded-xl bg-white/5 border border-white/10"
                      >
                        <stat.icon className="w-6 h-6 text-cyan-400 mb-2" />
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <p className="text-gray-400 text-sm">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Database className="w-5 h-5 text-cyan-400" />
                    Recent Detections
                  </h2>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {history.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">No detections yet</p>
                    ) : (
                      history.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="p-3 rounded-lg bg-white/5 border border-white/10 flex flex-wrap gap-2 items-center justify-between"
                        >
                          <span className="font-medium">{item.sign}</span>
                          <div className="text-right">
                            <span className="text-cyan-400 text-sm">{(item.confidence * 100).toFixed(0)}%</span>
                            <p className="text-gray-500 text-xs">{item.time}</p>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>

                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-cyan-400" />
                    Quick Settings
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">Sensitivity</label>
                      <input
                        type="range"
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        defaultValue={75}
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">Smoothing</label>
                      <input
                        type="range"
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        defaultValue={50}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Database className="w-5 h-5 text-cyan-400" />
                Detection History
              </h2>
              <div className="space-y-3">
                {history.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No history available</p>
                ) : (
                  history.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-wrap gap-2 items-center justify-between"
                    >
                      <div>
                        <p className="font-semibold text-lg">{item.sign}</p>
                        <p className="text-gray-400 text-sm">{item.time}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-cyan-400">{(item.confidence * 100).toFixed(0)}%</p>
                        <p className="text-gray-500 text-xs">Confidence</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5 text-cyan-400" />
                Settings
              </h2>
              <div className="space-y-6">
                {[
                  { label: 'Camera Source', type: 'select', options: ['Default Camera', 'External Camera 1', 'External Camera 2'] },
                  { label: 'Resolution', type: 'select', options: ['720p', '1080p', '4K'] },
                  { label: 'Frame Rate', type: 'select', options: ['30 FPS', '60 FPS', '120 FPS'] },
                  { label: 'Detection Threshold', type: 'range', min: 0, max: 100, default: 85 },
                  { label: 'Auto-save Recordings', type: 'toggle', default: true },
                  { label: 'Sound Alerts', type: 'toggle', default: false }
                ].map((setting, i) => (
                  <div key={i}>
                    <label className="text-gray-300 font-medium mb-2 block">{setting.label}</label>
                    {setting.type === 'select' ? (
                      <select className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:outline-none">
                        {setting.options.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : setting.type === 'range' ? (
                      <input
                        type="range"
                        min={setting.min}
                        max={setting.max}
                        defaultValue={setting.default}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                      />
                    ) : (
                      <div className="w-12 h-6 bg-cyan-500/20 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-cyan-500 rounded-full ml-auto" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default App
