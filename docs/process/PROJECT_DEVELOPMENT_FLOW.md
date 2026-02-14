# PROJECT DEVELOPMENT FLOW

## 1. 目标

建立一套适用于 `SeekForHelp` 的轻量专业研发流程，兼顾：

- 快速验证 MVP
- 需求可追踪
- 质量可度量
- 上线可验收

## 2. 生命周期（MVP）

1. Discover（问题定义）
2. Define（PID/PRD 明确）
3. Plan（技术方案与迭代计划）
4. Build（开发与联调）
5. Verify（测试与缺陷修复）
6. Accept（业务验收）
7. Release（灰度/正式发布）
8. Operate（监控与复盘）

## 3. 每阶段产出物

| 阶段 | 必要产出 | 负责人 |
|---|---|---|
| Discover | 问题陈述、目标用户、北极星指标 | 产品 |
| Define | PID、PRD、范围边界（In/Out） | 产品 |
| Plan | 技术方案、接口清单、迭代排期、风险清单 | 技术 |
| Build | 代码、开发日志、联调记录 | 技术 |
| Verify | 测试用例、测试报告、缺陷清单 | 测试/技术 |
| Accept | UAT 验收报告、上线检查单 | 产品/业务 |
| Release | 发布记录、回滚预案、监控项 | 技术 |
| Operate | 周报、指标复盘、改进项 | 全员 |

## 4. 质量门禁（Quality Gates）

### Gate A：需求冻结前

- PID/PRD 状态 = `Approved`
- 功能范围、非功能需求、验收标准明确
- 关键风险已登记且有应对动作

### Gate B：提测前

- 核心流程自测通过（发布->接单->提交->验收->结算）
- 关键日志埋点已落地
- 风控策略最小集可用（定位、重复提交、异常账号）

### Gate C：上线前

- P0/P1 缺陷清零
- UAT 验收通过
- 回滚预案已演练或可执行
- 值班与告警责任人明确

## 5. 指标体系（MVP 必看）

- 5 分钟接单率
- 完单率
- 验收通过率
- 申诉率
- 7 日复购发布率
- 单任务毛利

## 6. 文档维护责任

- PID/PRD：产品 owner
- 开发日志：开发 owner
- 测试报告：测试 owner
- 验收报告：产品 + 业务 owner
- 发布记录：技术 owner

## 7. 专业实践参考（官方）

- ISO/IEC/IEEE 12207（软件生命周期过程）
  - https://www.iso.org/standard/43447.html
- ISO/IEC/IEEE 29148（需求工程与需求文档）
  - https://www.iso.org/standard/72089.html
- ISO/IEC/IEEE 29119（软件测试标准）
  - https://www.iso.org/standard/45142.html
- The Scrum Guide 2020
  - https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-US.pdf
- Atlassian Product Requirements Template（PRD 实务参考）
  - https://www.atlassian.com/agile/product-management/requirements

## 8. 执行原则

1. 先可用，再完美。
2. 文档与代码同版本演进。
3. 每个结论都要有可验证指标。
4. 每次迭代至少关闭一个核心风险。
