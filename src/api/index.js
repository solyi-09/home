// import axios from "axios";
import fetchJsonp from "fetch-jsonp";

/**
 * 音乐播放器
 */

// 获取音乐播放列表
export const getPlayerList = async (server, type, id) => {
  const res = await fetch(
    `${import.meta.env.VITE_SONG_API}?server=${server}&type=${type}&id=${id}`,
  );
  const data = await res.json();

  if (data[0].url.startsWith("@")) {
    // eslint-disable-next-line no-unused-vars
    const [handle, jsonpCallback, jsonpCallbackFunction, url] = data[0].url.split("@").slice(1);
    const jsonpData = await fetchJsonp(url).then((res) => res.json());
    const domain = (
      jsonpData.req_0.data.sip.find((i) => !i.startsWith("http://ws")) ||
      jsonpData.req_0.data.sip[0]
    ).replace("http://", "https://");

    return data.map((v, i) => ({
      name: v.name || v.title,
      artist: v.artist || v.author,
      url: domain + jsonpData.req_0.data.midurlinfo[i].purl,
      cover: v.cover || v.pic,
      lrc: v.lrc,
    }));
  } else {
    return data.map((v) => ({
      name: v.name || v.title,
      artist: v.artist || v.author,
      url: v.url,
      cover: v.cover || v.pic,
      lrc: v.lrc,
    }));
  }
};

/**
 * 一言
 */

// 获取一言数据
export const getHitokoto = async () => {
  const res = await fetch("https://v1.hitokoto.cn");
  return await res.json();
};

/**
 * 天气
 */

// 获取 IP 地址
export const getIp = async () => {
  const res = await fetch("https://myip.ipip.net/json");
  return await res.json();
};

// 高德 API 地址
const AMAP_RESTAPI_API = import.meta.env.VITE_AMAP_RESTAPI_API || "https://restapi.amap.com";

// 获取高德地理位置信息
export const getAdcode = async (key, ip) => {
  const res = await fetch(`${AMAP_RESTAPI_API}/v3/ip?key=${key}&ip=${ip}`);
  return await res.json();
};

// 获取高德地理天气信息
export const getWeather = async (key, city) => {
  const res = await fetch(`${AMAP_RESTAPI_API}/v3/weather/weatherInfo?key=${key}&city=${city}`);
  return await res.json();
};

// 获取 BigDataCloud 地理位置信息（免费、无需 Key）
// 传入经纬度时进行逆地理编码，不传时按 IP 定位
// https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api
export const getBigDataCloudLocation = async (coords) => {
  const params = new URLSearchParams({ localityLanguage: "zh-Hans" });
  if (coords) {
    params.set("latitude", coords.latitude);
    params.set("longitude", coords.longitude);
  }
  const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?${params}`);
  if (!res.ok) throw new Error(`BigDataCloud 请求失败：${res.status}`);
  return await res.json();
};

// 获取 Open-Meteo 实时天气（免费、无需 Key）
// https://open-meteo.com/en/docs
export const getOpenMeteoWeather = async (latitude, longitude) => {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,weather_code,wind_direction_10m,wind_speed_10m",
    timezone: "auto",
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!res.ok) throw new Error(`Open-Meteo 请求失败：${res.status}`);
  return await res.json();
};
