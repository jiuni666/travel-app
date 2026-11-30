// ============================================================
//  高德地图接入配置
//  ------------------------------------------------------------
//  用法（在 index.html 的 <head> 里，必须在加载高德脚本之前）：
//    <script src="config.js"></script>
//
//  然后加载地图：
//    <script src="https://webapi.amap.com/loader.js"></script>
//    <script>
//      AMapLoader.load({
//        key: window.AMAP_CONFIG.key,
//        version: window.AMAP_CONFIG.version,
//        plugins: window.AMAP_CONFIG.plugins
//      }).then(AMap => { /* 初始化地图 */ });
//    </script>
//
//  ⚠️ 安全密钥为空时，地图会报 INVALID_USER_SCODE，加载不出来。
// ============================================================

window._AMapSecurityConfig = {
  // 高德控制台 → 应用管理 → 你的 Key 右侧「安全密钥」
  // 2021-12 之后申请的 Key 必须配这一项，否则报 INVALID_USER_SCODE
  securityJsCode: 'bb15fbeea3f3842e1bd6652e991ef62d'
};

window.AMAP_CONFIG = {
  key: '790619f3a8d52c1e77855e015319c83d',
  version: '2.0',
  plugins: [
    'AMap.Driving',    // 驾车路径规划
    'AMap.Walking',    // 步行路径规划
    'AMap.Riding',     // 骑行路径规划
    'AMap.Transfer',   // 公交路径规划（跨城/长距离用）
    'AMap.Geocoder',   // 地理编码：地名 → 经纬度
    'AMap.PlaceSearch',// POI 搜索：模糊找地点
    'AMap.AutoComplete',// 输入联想
    'AMap.Scale',
    'AMap.ToolBar'
  ]
};
