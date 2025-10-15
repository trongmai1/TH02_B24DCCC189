import { useState } from "react";
import axios from "axios";

interface WeatherData {
  current_condition: {
    temp_C: string;
    weatherDesc: { value: string }[];
  }[];
}

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData|null>(null);

  const getWeather = async () => {
    if (!city) return;
    try {
      const res = await axios.get(`https://wttr.in/${city}?format=j1`);
      setWeather(res.data);
    } catch {
      alert("Không tìm thấy thành phố!");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Bài 1: Ứng dụng Thời tiết</h2>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Nhập thành phố"
      />
      <button onClick={getWeather}>Xem thời tiết</button>

      {weather && (
        <div style={{ marginTop: 20 }}>
          <h3>{city.toUpperCase()}</h3>
          <p>Nhiệt độ: {weather.current_condition[0].temp_C}°C</p>
          <p>Tình trạng: {weather.current_condition[0].weatherDesc[0].value}</p>
        </div>
      )}
    </div>
  );
}