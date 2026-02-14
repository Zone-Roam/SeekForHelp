# Git 账号切换指南

## 查看当前账号

```bash
# 查看当前仓库配置
git config user.name
git config user.email

# 查看全局配置
git config --global user.name
git config --global user.email
```

## 切换账号（仓库级别）

在项目目录下运行，只影响当前仓库：

```bash
git config user.name "你的用户名"
git config user.email "你的邮箱"
```

## 切换账号（全局）

影响所有仓库：

```bash
git config --global user.name "你的用户名"
git config --global user.email "你的邮箱"
```

## 清除缓存的登录凭据

当 push 时需要换一个 GitHub 账号登录：

```bash
# Windows — 清除 Git Credential Manager 缓存
# 方法1：命令行
cmdkey /delete:git:https://github.com

# 方法2：图形界面
# 控制面板 → 凭据管理器 → Windows 凭据 → 找到 git:https://github.com → 删除
```

删除后下次 `git push` 会重新弹出浏览器验证。

## 快速一键切换

复制下面的命令，改成你的信息直接跑：

```bash
# 切到账号 A
git config user.name "Zone-Roam" && git config user.email "go15113226366@gmail.com"

# 切到账号 B（改成你的另一个账号）
git config user.name "另一个用户名" && git config user.email "另一个邮箱"
```
