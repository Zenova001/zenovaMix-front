// src/pages/MapPage.tsx
import { useEffect, useRef } from "react";

const MapPage = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mapContainerRef.current || !window.Map) return;
    // 初始化地图实例（中心点设为北京）
    const map = new window.BMap.Map(mapContainerRef.current);
    const point = new window.BMap.Point(116.404, 39.915); // 经纬度
    map.centerAndZoom(point, 15); // 缩放级别 15
    map.enableScrollWheelZoom(true); // 允许滚轮缩放
    // 添加标记点
    const marker = new window.BMap.Marker(point);
    map.addOverlay(marker);
  }, []);

  return (
    <div
      ref={mapContainerRef}
      style={{ width: "100%", height: "600px" }} // 必须设置宽高
    />
  );
};

export default MapPage;
