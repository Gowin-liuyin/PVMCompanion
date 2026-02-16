# ScholarVocab (科研词汇动态助手)

这是一个专门为初级科研人员设计的工具，结合 Zotero 7 插件与 Web 应用，帮助你在阅读论文时快速积累专业词汇，并根据艾宾浩斯遗忘曲线进行科学复习。

## 核心功能

1.  **Zotero 7 划词入库**：在 Zotero 阅读器中选中单词，一键翻译并同步。
2.  **动态翻译**：支持接入 OpenAI/DeepL 等 API 进行学术语境下的翻译。
3.  **艾宾浩斯复习**：基于 SM-2 算法，自动安排复习计划，提供闪卡式复习界面。
4.  **邮件提醒**：每日自动发送复习提醒邮件。

## 项目结构

- `web-app/`: 基于 Next.js + SQLite 的管理后台。
- `zotero-plugin/`: Zotero 7 插件源码。

## 快速开始

### 1. 部署 Web 应用
1. 进入 `web-app` 目录：`cd web-app`
2. 安装依赖：`npm install`
3. 配置环境：复制 `.env.example` 为 `.env` 并填写你的配置。
4. 初始化数据库：`npx prisma migrate dev`
5. 启动应用：`npm run dev` (访问 http://localhost:3000)

### 2. 安装 Zotero 插件
1. 打开 Zotero 7。
2. 前往 `Tools` -> `Add-ons`。
3. 点击齿轮图标，选择 `Install Add-on From File...`。
4. 选择 `zotero-plugin` 文件夹（或将其打包为 .xpi 后选择）。
   *注意：开发阶段可以开启 Zotero 的调试模式直接加载文件夹。*

### 3. 使用方法
1. 在 Zotero 中阅读 PDF。
2. 选中单词，点击右键菜单中的 **"ScholarVocab: Sync Word"**。
3. 单词将自动出现在 http://localhost:3000 的词库中。
4. 每天登录 Web 端或通过邮件提醒进行复习。

## 开源协议
本项目将提交至 https://github.com/Gowin-liuyin/PVMCompanion.git 并在 GitHub 上开源。
