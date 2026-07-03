# Next.js Site Template

基于 Next.js + TypeScript + Tailwind + Cloudflare Workers 的站点模板。

使用这个模板，新项目可以在 10 分钟内完成基础结构，包括：

- Next.js App Router + 静态导出
- Tailwind CSS
- Cloudflare Workers 部署（`wrangler deploy`）
- 默认页面：首页、Pricing、Contact、Privacy、Terms
- 响应式 Header + Footer + 移动端导航
- SEO 骨架：metadata、sitemap.xml、robots.txt
- 自动化配置脚本
- 阶段式工作流提示词

---

## 快速开始

### 1. 从模板创建新仓库

点击 GitHub 页面上的 **"Use this template"** 按钮，创建一个新仓库。

### 2. 拉取到本地

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git
cd YOUR_NEW_REPO
npm install
```

### 3. 运行初始化向导

```bash
bash scripts/setup.sh
```

会问你：
- 项目名
- 站点标题
- 生产域名
- 联系邮箱
- Hero 文案

然后自动替换所有占位符、生成 `.env.local` 和 `STAGE_STATUS.md`。

### 4. 配置 Secrets（可选）

```bash
bash scripts/setup-secrets.sh
```

会交互式配置：
- Creem API Key
- GA4 Measurement ID
- Microsoft Clarity Project ID

### 5. 构建和部署

```bash
npm run build
npm run preview
npm run deploy
```

---

## 目录结构

```
.
├── app/                 # Next.js 页面
│   ├── page.tsx          # 首页
│   ├── pricing/page.tsx  # 定价页
│   ├── contact/page.tsx  # 联系页
│   ├── privacy/page.tsx  # 隐私政策
│   ├── terms/page.tsx    # 服务条款
│   ├── sitemap.ts
│   └── robots.ts
├── components/          # 公共组件
├── scripts/             # 自动化脚本
├── PROMPT_SYSTEM.md     # 阶段式工作流提示词
├── next.config.ts
├── wrangler.jsonc
└── .env.local.example
```

---

## 重要事项

- **不要在 GitHub 上提交真实 token**。`.env.local` 和 `wrangler secret` 是安全的存储方式。
- 模板使用了静态导出（`output: "export"`），适合 Cloudflare Workers 的 assets 绑定。
- 所有 `REPLACE_*` 占位符都应在运行 `setup.sh` 后被替换。

---

## 常用命令

| 命令 | 说明 |
|---|---|
| `npm run dev` | 本地开发 |
| `npm run build` | 生成静态资产 |
| `npm run preview` | 本地预览 Worker |
| `npm run deploy` | 部署到 Cloudflare |
