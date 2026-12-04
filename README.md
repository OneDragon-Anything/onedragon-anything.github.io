# 一条龙主页

一条龙的官方网站，基于 [VuePress](https://vuepress.vuejs.org/zh/) 构建，文档内容为 `src/` 下的 Markdown。

## 🚀 快速开始

### 1️⃣ 环境准备

```powershell
winget install OpenJS.NodeJS.LTS   # 安装 Node.js
npm install -g pnpm                # 安装 pnpm 包管理器
```

> 装完重开终端，当前窗口还认不到新装的 `node` / `pnpm`。

### 2️⃣ 安装依赖

```powershell
npm config set registry https://registry.npmmirror.com   # 可选：把源换到国内镜像
pnpm install                                             # 安装项目依赖
```

### 3️⃣ 本地开发

```powershell
pnpm docs:dev   # 本地预览官网页面
```

浏览器打开 [localhost:8080](http://localhost:8080)，改完保存页面自动刷新。

### 4️⃣ 构建预览

```powershell
pnpm docs:build     # 构建静态站点
pnpm docs:preview   # 预览构建后的成品
```

预览地址 [localhost:4173](http://localhost:4173)，没有热更新，改完得重新 build 才看得到。

### 🟦 其他命令

```powershell
pnpm docs:update-package   # 升级 VuePress 与主题
pnpm docs:clean-dev        # 清缓存后重启开发预览
```

## 🎨 资源链接

- [图标库 - FontAwesome](https://fontawesome.com/search?o=r&m=free)
- [VuePress 官方文档](https://vuepress.vuejs.org/zh/)
