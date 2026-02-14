# MAP PROVIDER DECISION (MVP)

## 1. 决策结论

- `微信小程序优先`：首选腾讯地图（集成路径最短）
- `原生 APP 优先`：首选高德（文档与定价透明度高）
- 架构必须实现 `MapAdapter`，确保可切换供应商

## 2. 决策标准

1. 覆盖能力：地理编码、逆地理、POI、路线、交通、天气
2. 接入效率：SDK/小程序插件成熟度
3. 商业可行性：价格与配额透明度
4. 合规性：商用授权与数据使用边界
5. 风险控制：单供应商锁定风险

## 3. 对比摘要

| 维度 | 腾讯位置服务 | 高德开放平台 | 百度地图开放平台 |
|---|---|---|---|
| 小程序适配 | 强（微信生态） | 有插件 | 有支持 |
| 开发者使用广度 | 高 | 高 | 高 |
| 定价透明度（公开） | 中 | 高 | 中 |
| 商业授权流程 | 中 | 中 | 中-高 |
| MVP 推荐度 | 高 | 高 | 中 |

## 4. 落地要求

1. 禁止在业务层直接耦合某家 SDK。
2. 所有地图调用经 `MapAdapter`：
   - `geocode()`
   - `reverseGeocode()`
   - `nearbySearch()`
   - `routePlanning()`
   - `trafficStatus()`
   - `weather()`
3. 日志中记录供应商、接口、耗时、费用估算。

## 5. 官方参考链接

- 腾讯位置服务 WebService 总览
  - https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview
- 腾讯位置服务 FAQ（配额/Key 等）
  - https://lbs.qq.com/faq/serverFaq/webServiceKey
- 高德开放平台（升级、配额与计费说明入口）
  - https://lbs.amap.com/upgrade
- 高德 WebService 流量限制
  - https://lbs.amap.com/api/webservice/guide/tools/flowlevel
- 百度地图开放平台（配额与流量包）
  - https://lbs.baidu.com/cashier/quota
- 百度地图商用授权
  - https://lbsyun.baidu.com/cashier/auth
- 大众点评开放平台
  - https://open.dianping.com/
- 美团开放平台
  - https://openapi.meituan.com/
