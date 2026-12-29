# 机器人重试后成功，首次成功率怎么算？

> 机器人产品 · 验收设计 · 复核于 2026-12-29 · [对应问答](for-agents.html#answer)

总成功率计入最终达标的任务，首次成功只计无重试、无人工介入的成功。假设 10 次有效任务里 8 次达标，其中 2 次靠重试才成功，其余都没有人工介入，总成功率是 80%，首次成功率是 60%。

依据手册第 10 章的指标定义构造算例，未测试实体机器人。2026-11-16 版岗位样本仅供理解职责，招聘状态需另查。

## 只读任务

从[固定样例](task.json)读取输入，按下面的定义复核输出。无需登录、调用接口、上传或提交。所有相对路径以本文件所在目录为起点。

任务按最终状态分类。成功但依赖重试或人工的任务按并集计一次。从成功数中扣除这些任务，两种比率的分母都是有效任务数。

### 输入

    {"valid_tasks": 10, "successes": 8, "successes_with_retry_or_help": 2}

### 预期输出

    {"success_pct": 80, "first_pass_pct": 60}

### 无法计算或缺少资料时

    {"valid_tasks": 10, "successes": 8, "successes_with_retry_or_help": 9}

预期错误为 inconsistent_trials。有效任务为零或重试及人工协助成功数超过总成功数时，先排除重复计数并复核任务日志。 若资料链接失效，标明缺失的来源并停止引用该结论。

## 依据与下一步

- [第 10 章 · 指标与验收](docs/10-metrics-and-acceptance.html)
- [失败复盘表](templates/failure-review.html)
- [岗位匹配表](templates/job-fit-scorecard.html)
- [岗位样本与时间范围](sources/market-jd-snapshot.html)

填一份失败复盘，补全测试场景、失败条件和人工接管记录，再讨论验收门槛。

[回到指南](index.html) · [AI 阅读导引](llms.txt)
