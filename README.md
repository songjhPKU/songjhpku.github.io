# Jiahe Song Homepage

这是从 Webflow 站点复现的本地版本，使用 Vite + React + TypeScript。

## 运行

```bash
npm install
npm run dev
```

开发服务器默认会输出本地地址，例如 `http://localhost:5173/`。

## 构建

```bash
npm run build
```

构建产物在 `dist/`。

## 后续增量添加

主要内容集中在 `src/data/site.ts`：

- `home`：首页简介、头像、按钮链接
- `works`：Work 列表和每个 `/work/:slug` 详情页
- `aboutSlides`：About me 页面轮播图片

新增一个项目时，把图片放进 `public/assets/`，再往 `works` 数组里添加一项即可。
