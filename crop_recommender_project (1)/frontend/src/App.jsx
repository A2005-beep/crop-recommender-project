
import React, {useState} from "react"

export default function App(){
  const [loc, setLoc] = useState(null)
  const [weather, setWeather] = useState(null)
  const [ph, setPh] = useState(6.5)
  const [N, setN] = useState(90)
  const [P, setP] = useState(42)
  const [K, setK] = useState(43)
  const [rainfall, setRainfall] = useState(200)
  const [soilType, setSoilType] = useState("loam")
  const [result, setResult] = useState(null)
  const [lang, setLang] = useState("en-US")

  const getLocation = ()=>{
    if(!navigator.geolocation){ alert("Geolocation not supported"); return }
    navigator.geolocation.getCurrentPosition(async pos=>{
      const {latitude, longitude} = pos.coords
      setLoc({latitude, longitude})
      // fetch weather
      const key = import.meta.env.VITE_OPENWEATHER_KEY || import.meta.env.REACT_APP_OPENWEATHER_KEY
      if(key){
        try{
          const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${key}`
          const r = await fetch(url)
          const j = await r.json()
          setWeather({temperature:j.main.temp, humidity:j.main.humidity})
        }catch(e){ console.error(e) }
      }
    }, err=>alert("Permission denied or error: "+err.message))
  }

  const callPredict = async ()=>{
    if(!loc) return alert("Get location first")
    const payload = {
      latitude: loc.latitude,
      longitude: loc.longitude,
      temperature_c: weather?.temperature,
      humidity: weather?.humidity,
      ph: parseFloat(ph),
      N: parseFloat(N), P: parseFloat(P), K: parseFloat(K),
      rainfall: parseFloat(rainfall),
      soil_type: soilType
    }
    const api = import.meta.env.VITE_API_URL || import.meta.env.REACT_APP_API_URL || "http://localhost:8000"
    const res = await fetch(api + "/predict", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(payload)})
    const j = await res.json()
    setResult(j)
    speakResult(j)
  }

  const speakResult = (j)=>{
    if(!("speechSynthesis" in window)) return
    const text = `Recommended crop: ${j.recommended_crop}. Confidence ${Math.round((j.confidence||0)*100)} percent.`
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang
    window.speechSynthesis.speak(u)
  }

  return (<div className="container">
    <div className="card">
      <h2>AI Crop Recommender</h2>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <button className="btn" onClick={getLocation}>Use my location</button>
        <button className="btn" onClick={callPredict}>Get Recommendation</button>
      </div>

      {loc && <div style={{marginTop:12}}><strong>Location:</strong> {loc.latitude.toFixed(4)}, {loc.longitude.toFixed(4)}</div>}
      {weather && <div><strong>Weather:</strong> {weather.temperature} °C, {weather.humidity}%</div>}

      <div style={{marginTop:12}}>
        <label>Soil pH <input type="number" step="0.1" value={ph} onChange={e=>setPh(e.target.value)} /></label>
      </div>
      <div style={{display:"flex",gap:8, marginTop:8}}>
        <label>N <input type="number" value={N} onChange={e=>setN(e.target.value)} /></label>
        <label>P <input type="number" value={P} onChange={e=>setP(e.target.value)} /></label>
        <label>K <input type="number" value={K} onChange={e=>setK(e.target.value)} /></label>
      </div>
      <div style={{marginTop:8}}>
        <label>Rainfall (mm/year) <input type="number" value={rainfall} onChange={e=>setRainfall(e.target.value)} /></label>
      </div>
      <div style={{marginTop:8}}>
        <label>Soil type <select value={soilType} onChange={e=>setSoilType(e.target.value)}>
          <option>loam</option><option>clay</option><option>sandy</option><option>peat</option>
        </select></label>
      </div>

      <div style={{marginTop:12}}>
        <label>Voice language <select value={lang} onChange={e=>setLang(e.target.value)}>
          <option value="en-US">English (US)</option>
          <option value="hi-IN">Hindi</option>
          <option value="bn-IN">Bengali</option>
          <option value="ta-IN">Tamil</option>
          <option value="mr-IN">Marathi</option>
        </select></label>
      </div>

      {result && <div style={{marginTop:16}} className="card">
        <h3>Recommendation</h3>
        <p><strong>{result.recommended_crop}</strong></p>
        <p>Confidence: {Math.round((result.confidence||0)*100)}%</p>
      </div>}

    </div>
  </div>)
}
