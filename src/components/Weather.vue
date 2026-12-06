<template>
  <div class="weather" v-if="weatherData.adCode.city && weatherData.weather.weather">
    <span>{{ weatherData.adCode.city }}&nbsp;</span>
    <span>{{ weatherData.weather.weather }}&nbsp;</span>
    <span>{{ weatherData.weather.temperature }}℃</span>
    <span class="sm-hidden">
      &nbsp;{{
        weatherData.weather.winddirection?.endsWith("风")
          ? weatherData.weather.winddirection
          : weatherData.weather.winddirection + "风"
      }}&nbsp;
    </span>
    <span class="sm-hidden">{{ weatherData.weather.windpower }}&nbsp;级</span>
  </div>
  <div class="weather" v-else>
    <span>天气数据获取失败</span>
  </div>
</template>

<script setup>
import { getAdcode, getWeather, getIp, getBigDataCloudLocation, getOpenMeteoWeather } from "@/api";
import { Error } from "@icon-park/vue-next";

// 高德开发者 Key
const mainKey = import.meta.env.VITE_WEATHER_KEY;

// 天气数据
const weatherData = reactive({
  adCode: {
    city: null, // 城市
    adcode: null, // 城市编码
  },
  weather: {
    weather: null, // 天气现象
    temperature: null, // 实时气温
    winddirection: null, // 风向描述
    windpower: null, // 风力级别
  },
});

// WMO 天气代码 -> 中文描述
// https://open-meteo.com/en/docs#weathervariables
const WMO_CODES = {
  0: "晴",
  1: "晴间多云",
  2: "多云",
  3: "阴",
  45: "雾",
  48: "雾凇",
  51: "小毛毛雨",
  53: "毛毛雨",
  55: "大毛毛雨",
  56: "冻毛毛雨",
  57: "冻毛毛雨",
  61: "小雨",
  63: "中雨",
  65: "大雨",
  66: "冻雨",
  67: "冻雨",
  71: "小雪",
  73: "中雪",
  75: "大雪",
  77: "雪粒",
  80: "阵雨",
  81: "阵雨",
  82: "强阵雨",
  85: "阵雪",
  86: "强阵雪",
  95: "雷阵雨",
  96: "雷阵雨伴有冰雹",
  99: "雷阵雨伴有冰雹",
};

// 风向角度 -> 中文风向（气象风向即风的来向）
const WIND_DIRECTIONS = ["北", "东北", "东", "东南", "南", "西南", "西", "西北"];
const getWindDirection = (deg) => WIND_DIRECTIONS[Math.round(deg / 45) % 8];

// 风速 (km/h) -> 蒲福风级
const BEAUFORT_LIMITS = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];
const getWindPower = (speed) => {
  const level = BEAUFORT_LIMITS.findIndex((limit) => speed < limit);
  return level === -1 ? 12 : level;
};

// 获取浏览器定位，失败或被拒绝时返回 null
const getBrowserCoords = () =>
  new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve(coords),
      () => resolve(null),
      { timeout: 8000, maximumAge: 30 * 60 * 1000 },
    );
  });

// 高德：IP 定位 + 实时天气
const getAmapWeather = async () => {
  const ip = await getIp();
  if (ip.ret !== "ok") throw "获取 IP 失败";
  const adCode = await getAdcode(mainKey, ip.data.ip);
  if (adCode.infocode !== "10000" || !adCode.adcode?.length) throw "地区查询失败";
  const result = await getWeather(mainKey, adCode.adcode);
  const live = result.lives?.[0];
  if (!live) throw "天气查询失败";
  return {
    adCode: { city: adCode.city, adcode: adCode.adcode },
    weather: {
      weather: live.weather,
      temperature: live.temperature,
      winddirection: live.winddirection,
      windpower: live.windpower,
    },
  };
};

// BigDataCloud 定位 + Open-Meteo 实时天气
// 按 BigDataCloud 使用规范，优先使用浏览器定位，失败时再退回 IP 定位
const getFreeWeather = async () => {
  const coords = await getBrowserCoords();
  const location = await getBigDataCloudLocation(coords);
  const { latitude, longitude } = location;
  const { current } = await getOpenMeteoWeather(latitude, longitude);
  return {
    adCode: {
      city: location.city || location.locality || location.principalSubdivision || "未知地区",
      adcode: null,
    },
    weather: {
      weather: WMO_CODES[current.weather_code] ?? "未知",
      temperature: Math.round(current.temperature_2m),
      winddirection: getWindDirection(current.wind_direction_10m),
      windpower: getWindPower(current.wind_speed_10m),
    },
  };
};

// 获取天气数据：配置了高德 Key 时优先使用高德，失败则退回免费接口
const getWeatherData = async () => {
  try {
    let data = null;
    if (mainKey) {
      try {
        data = await getAmapWeather();
      } catch (error) {
        console.warn("高德天气获取失败，使用备用接口：", error);
      }
    }
    data ??= await getFreeWeather();
    Object.assign(weatherData, data);
  } catch (error) {
    console.error("天气信息获取失败:" + error);
    onError("天气信息获取失败");
  }
};

// 报错信息
const onError = (message) => {
  ElMessage({
    message,
    icon: h(Error, {
      theme: "filled",
      fill: "#efefef",
    }),
  });
  console.error(message);
};

onMounted(() => {
  // 调用获取天气
  getWeatherData();
});
</script>
