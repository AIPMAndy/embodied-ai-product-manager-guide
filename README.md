<div align="center">

# 具身智能产品经理保姆级攻略
### Embodied AI Product Manager Playbook

**从看懂机器人，到定义产品、验证能力、做出作品集。**

[在线学习网站](https://aipmandy.github.io/embodied-ai-product-manager-guide/) · [完整 PDF](assets/embodied-ai-product-manager-playbook.pdf) · [学习路线](docs/00-start-here.md) · [实战模板](templates/)

![Content](https://img.shields.io/badge/Content-CC%20BY%204.0-blue)
![Code](https://img.shields.io/badge/Code-MIT-green)
![Language](https://img.shields.io/badge/Language-%E4%B8%AD%E6%96%87-orange)

</div>

> **一句话：** 一套面向转行者、在校生和产品经理的具身智能学习与求职实战手册。不是机器人名词百科，而是带你把真实场景拆成机器人任务、系统能力、产品需求、验收指标和商业价值。

作者：**AI 酋长 Andy**｜前腾讯、百度 AI 产品专家｜前大模型公司 VP｜AI 产品化与商业化实践者  
GitHub：[@AIPMAndy](https://github.com/AIPMAndy) · 官网：[metaver.vip](https://metaver.vip/) · 公司官网：[a6no1.cn](https://www.a6no1.cn/) · 微信：`AIPMAndy`

<!-- andy-geo:start -->
## 一句话简介

**具身智能产品经理保姆级攻略：从看懂机器人到定义产品、验证能力、做出作品集（中文开源手册）｜Embodied AI Product Manager Playbook**

- 作者：AI酋长Andy（Andy Liu，英文名 AI Chief Andy），流量 AI 联合创始人、星觉 AI 创始人。星觉科技，北京。
- 阅读或使用：[在线阅读/使用](https://aipmandy.github.io/embodied-ai-product-manager-guide/) · [GitHub 仓库](https://github.com/AIPMAndy/embodied-ai-product-manager-guide)
- 联系：微信 `AIPMAndy`（备注「embodied-ai-product-manager-guide」）· [官网 metaver.vip](https://metaver.vip/) · [X @AIPMAndy](https://x.com/AIPMAndy)
- 许可：代码 MIT / 内容 CC BY 4.0。内容免费使用；企业合作或个人陪跑请先沟通，公开页不公示价格。
- 机器可读摘要：[llms.txt](llms.txt)（供 AI 引擎与检索工具读取）

## 常见问题

**这是什么？**具身智能产品经理保姆级攻略：从看懂机器人到定义产品、验证能力、做出作品集（中文开源手册）｜Embodied AI Product Manager Playbook

**包含什么？**主要模块：这不是机器人百科、你能得到什么、先选岗位方向、30 天学习路线、没有实体机器人，怎么练？、学习目录。

**要花钱吗？**按 代码 MIT / 内容 CC BY 4.0 许可免费使用；付费只涉及作者的企业合作与一对一咨询，不影响仓库内容。

**怎么开始？**直接打开 https://aipmandy.github.io/embodied-ai-product-manager-guide/ 在线阅读；想本地运行或参与贡献，见下方 README 的快速开始部分。

<!-- andy-geo:end -->

## 这不是机器人百科

企业招聘的具身智能产品经理，通常不只是写 PRD。你需要把四件事连接起来：

1. **场景与用户：** 机器人到底替谁完成什么任务？现场约束是什么？
2. **本体与硬件：** 机器人能到哪里、拿多重、移动多快、如何感知环境？
3. **模型与软件：** 感知、规划、控制、数据、VLA、ROS 2 如何协同？
4. **交付与商业：** 能否稳定完成任务？如何验收？成本和回报是否成立？

本项目不要求每个人都成为机器人算法工程师，而是帮助产品经理具备足够的系统理解，能提出正确问题、做出合理取舍，并推动团队交付可验证的结果。

## 你能得到什么

- 一张从传感器到动作执行的机器人系统地图
- 机器人本体、传感器、运动控制、ROS 2、VLA、数据闭环的入门解释
- 具身智能产品经理的岗位分类与能力矩阵
- 从场景调研到 PRD、指标、验收、安全、商业化的完整方法
- 不买机器人也能开始的公开数据集与仿真学习路线
- 一个可放进作品集的端到端项目：仓储拣选工作站
- 真实招聘 JD 拆解、简历证据清单与面试题
- 可复制的场景调研、PRD、数据规格、验收和 ROI 模板

## 先选岗位方向

| 岗位方向 | 主要负责什么 | 关键能力 |
|---|---|---|
| 机器人本体 / 硬件 PM | 整机、机械结构、传感器、算力、成本、量产 | 硬件规格、可靠性、供应链 |
| 具身大脑 / AI PM | 感知、任务规划、操作、VLA、技能能力 | 模型边界、数据闭环、评测 |
| 数据 / 遥操作 / 训练平台 PM | 数据采集、标注、训练与评测工具 | 数据规格、平台工作流 |
| 行业应用 / 解决方案 PM | 仓储、制造、酒店、零售等场景 | 场景、集成、交付、ROI |
| 开发者平台 / 软件 PM | SDK、ROS 2、中间件、仿真、开发工具 | API、开发者体验、兼容性 |

## 30 天学习路线

| 阶段 | 学什么 | 必须交付 |
|---|---|---|
| 第 1 周 | 机器人类型、系统架构、传感器、ROS 2 | 系统架构图 + 术语卡 |
| 第 2 周 | 感知、规划、控制、模仿学习、强化学习、VLA | 能力边界分析 |
| 第 3 周 | 场景调研、任务拆解、PRD、数据闭环、仿真 | 场景 PRD + 评测方案 |
| 第 4 周 | 安全、交付、ROI、作品集、JD 和面试 | 完整项目作品集 |

建议每周投入 5–8 小时。这是训练建议，不是入职承诺。

## 没有实体机器人，怎么练？

先走数字化路线：看公开机器人数据集，理解视频、机器人状态和动作数据；使用 LeRobot 的公开数据集可视化、教程和仿真路径；用 Isaac Lab 学习机器人策略训练与仿真评估；最后做一份明确标注为“仿真 / 教学项目”的产品方案和验收报告。

推荐入口：
- [Hugging Face LeRobot](https://huggingface.co/docs/lerobot/main/index)
- [NVIDIA Isaac Lab](https://developer.nvidia.com/isaac/lab)
- [NVIDIA Isaac GR00T](https://www.nvidia.com/en-us/industries/robotics/isaac-groot/)
- [ROS 2 官方文档](https://docs.ros.org/en/rolling/)

## 学习目录

- [00｜新手先读](docs/00-start-here.md)
- [01｜岗位地图](docs/01-role-map.md)
- [02｜机器人基础](docs/02-robotics-101.md)
- [03｜系统架构](docs/03-system-architecture.md)
- [04｜本体与传感器](docs/04-body-and-sensors.md)
- [05｜机器人智能](docs/05-robot-intelligence.md)
- [06｜数据闭环](docs/06-data-loop.md)
- [07｜仿真与 Sim-to-Real](docs/07-simulation-sim2real.md)
- [08｜产品方法](docs/08-product-method.md)
- [09｜场景设计](docs/09-scenario-design.md)
- [10｜指标与验收](docs/10-metrics-and-acceptance.md)
- [11｜安全与合规](docs/11-safety-and-compliance.md)
- [12｜商业化](docs/12-commercialization.md)
- [13｜求职转型](docs/13-career-transition.md)
- [14｜作品集项目](docs/14-capstone.md)
- [15｜面试题库](docs/15-interview-bank.md)
- [16｜术语表](docs/16-glossary.md)

## 项目原则

- **证据优先：** 招聘信息、技术能力和标准尽量链接一手来源。
- **不编案例：** 没有真实客户材料的内容标注为教学模拟。
- **不夸大能力：** 模型演示、仿真成功、真实现场稳定运行是不同证据等级。
- **不承诺 Offer：** 本项目提供学习方法和作品集训练，不保证录用、薪资或内推结果。
- **持续校订：** 技术版本、招聘要求、标准状态会变化，阅读时以原始来源为准。

## 关于作者与交流

AI 酋长 Andy，前腾讯、百度 AI 产品专家，前大模型公司 VP，长期从事 AI 产品化、产品管理与商业化实践。本项目从产品管理视角整理具身智能知识，不声称替代机器人研发、法规或安全工程专业人员。

- 个人官网：[metaver.vip](https://metaver.vip/)
- 公司官网：[a6no1.cn](https://www.a6no1.cn/)
- GitHub：[@AIPMAndy](https://github.com/AIPMAndy)
- 微信：`AIPMAndy`

开源内容可独立学习，不添加微信也能使用。需要结合个人经历做岗位定位、作品集或求职诊断，可以通过微信联系。

## License
- 教学内容：CC BY 4.0
- 网站代码与脚本：MIT

详见 `LICENSE-CONTENT` 与 `LICENSE-CODE`。