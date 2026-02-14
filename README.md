# Orbit - 职场降噪系统 (Career Signal Optimizer)

招聘市场的 **AI 真相层**。不生产职位、不生产简历，站在求职者与企业之间，双向清洗欺骗性信息，双向翻译非标需求。

## 产品定位

- **JD 废话粉碎机**：剔除 JD 套话、高亮潜台词、提炼核心交付
- **O-P-D 简历编译器**：将跨界经历编译成企业能看懂的商业语言
- **双盲胜率模拟**：投递前用简历「攻击」JD，得到预审报告与通过率预估

## 技术栈

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router

**无需后端**：当前所有逻辑都在浏览器内完成（规则 + 文本处理），部署时只需把 `npm run build` 生成的静态文件放到任意静态托管（如 Vercel / Netlify / 对象存储）即可。

## 本地运行

```bash
cd orbit-app
npm install
npm run dev
```

浏览器访问 `http://localhost:5173`。

## 接入真实 AI

当前三大功能使用**本地模拟逻辑**（规则 + 简单文本匹配），便于先跑通流程与 UI。接入 LLM 时：

1. **JD 废话粉碎机**：在 `src/services/jdDetector.ts` 中，将 `analyzeJd` 改为调用你的大模型 API，传入 JD 文本，要求返回与 `JdAuditResult` 一致的结构（核心交付、潜台词、已剔除套话、摘要）。
2. **O-P-D 简历编译器**：在 `src/services/opdCompiler.ts` 中，将 `compileToOpd` 改为调用 LLM，传入经历列表，返回 `OpdOutput[]`（原文、编译后表述、关键词）。
3. **双盲胜率模拟**：在 `src/services/doubleBlind.ts` 中，将 `runSimulation` 改为调用 LLM，传入 JD + 简历，返回 `SimulationReport`（匹配度、冲突、建议、摘要）。

保持上述接口类型不变即可无缝切换为真实 AI。

## 构建

```bash
npm run build
npm run preview  # 本地预览 dist 目录，确认后再部署
```

产物在 `dist/`，为纯静态文件（HTML/CSS/JS），可直接用于静态托管。

---

## 静态站点部署

本项目已按**静态站点**配置，无需服务器或数据库，任选一种方式即可上线。

### 方式一：Vercel（推荐）

1. 将代码推送到 GitHub / GitLab / Bitbucket。
2. 打开 [vercel.com](https://vercel.com)，用 Git 账号登录，**Import** 本仓库。
3. 保持默认（Framework: Vite，Build Command: `npm run build`，Output: `dist`），点击 **Deploy**。
4. 部署完成后会得到 `https://xxx.vercel.app`，之后每次推送到主分支会自动重新部署。

项目根目录已包含 `vercel.json`，用于 SPA 路由回退到 `index.html`。

### 方式二：Netlify

1. 将代码推送到 Git 仓库。
2. 打开 [netlify.com](https://www.netlify.com)，**Add new site -> Import an existing project**，选择仓库。
3. 构建配置已写在 `netlify.toml` 中，无需改填：Build command 为 `npm run build`，Publish directory 为 `dist`。
4. 部署后得到 `https://xxx.netlify.app`，SPA 直链（如 `/jd`、`/simulate`）会正确打开。

### 方式三：GitHub Pages

1. 将代码推送到 GitHub 仓库。
2. 仓库 **Settings -> Pages**：Source 选择 **GitHub Actions**。
3. 项目已包含工作流 `.github/workflows/deploy.yml`，推送到 `main` 分支后会自动构建并部署到 GitHub Pages。
4. 若站点地址为 **用户/组织页**（`https://用户名.github.io`），无需改配置。
5. 若为 **项目页**（`https://用户名.github.io/仓库名`），需指定 base 再构建。在仓库 **Settings -> Pages** 确认 URL 后，在 `vite.config.ts` 中临时改为 `base: '/仓库名/'`，或在本地执行：
   ```bash
   VITE_BASE=/仓库名/ npm run build
   ```
   再将 `dist` 内容部署到该项目页（或在工作流中设置环境变量 `VITE_BASE=/仓库名/`）。

### 方式四：自有静态托管（对象存储 + CDN）

1. 本地执行 `npm run build`。
2. 将 `dist/` 内全部文件上传到对象存储（如阿里云 OSS、腾讯云 COS、AWS S3）的桶根目录或指定前缀。
3. 开启静态网站托管，并设置**错误文档 / 404 回退**为 `index.html`，以便 SPA 路由（如 `/jd`、`/opd`）刷新或直链访问时仍返回单页应用。
4. 绑定域名并开启 CDN（可选）。

若部署在子路径（如 `https://你的域名/app/orbit/`），需在构建时指定 base：`VITE_BASE=/app/orbit/ npm run build`。

---

Orbit — 让每一次投递基于真实。
