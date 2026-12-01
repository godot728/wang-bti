# 网BTI · 网球球格测试

约球之前，先看看对方是哪一种。16 种球格、24 道题 + 2 道加试题，测完生成结果图和邀约话术。纯静态页面，没有构建步骤。

## 文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 整个测试（字体、二维码库都已内置，不依赖任何外部资源） |
| `r/XXXX.html` | 每个球格的分享落地页，带各自的预览标题和封面，打开后自动跳到结果 |
| `og/*.png` | 分享预览封面（首页 1 张，每个球格 1 张，1200×630） |
| `stats.html` | 统计查看页（需要 Netlify，见下） |
| `netlify/functions/` | 匿名计数函数（需要 Netlify） |

## 部署

### GitHub Pages
1. 把本目录所有文件推到一个仓库的 `main` 分支。
2. 仓库 Settings → Pages → Source 选 “Deploy from a branch”，分支 `main`，目录 `/ (root)`。
3. 地址是 `https://<用户名>.github.io/<仓库名>/`。**必须把页面里的网址换成这个地址**（预览封面、二维码用）：

```bash
OLD=https://wang-bti.netlify.app
NEW=https://<用户名>.github.io/<仓库名>
sed -i "s#$OLD#$NEW#g" index.html r/*.html
```
GitHub Pages 不能运行函数，统计会自动关闭，其他功能都正常。

### Netlify
- **连接 Git 仓库**（推荐）：在 Netlify 导入这个仓库，构建命令留空，发布目录填 `.`，函数目录已在 `netlify.toml` 里设置。
- **拖拽上传**：把本目录拖到 app.netlify.com/drop。拖拽方式不会部署函数，统计不会生效。
- 统计：在站点 Environment variables 里添加 `STATS_KEY`（自己定一个口令），部署后访问 `/stats.html` 输入口令即可看到漏斗和球格分布。

## 域名与国内访问
- `*.netlify.app` 和 `*.github.io` 在国内访问都不稳定，微信里也可能被提示风险。要在球群里大范围传播，建议：买一个自己的域名，绑定到 Netlify / Cloudflare Pages，并把上面的 sed 命令里的 `NEW` 换成这个域名。
- 要在微信里直接显示自定义分享卡片，需要已备案域名和公众号 JS-SDK，当前版本做不到；目前的预览图适用于 iMessage、Telegram、Slack、X 等。

## 统计记录什么
只记录匿名次数：打开、开始、答到第 6/12/18/24 题、看到结果（含球格代码）、生成分享图、复制链接、使用搭子匹配。不记录 IP、不使用 cookie。

## 自动部署（GitHub Actions）
- 推送到 `main` 后，`pages.yml` 会发布到 GitHub Pages，`netlify.yml` 会发布到 Netlify（需要仓库 Secrets：`NETLIFY_AUTH_TOKEN`、`NETLIFY_SITE_ID`、`STATS_KEY`）。
- 仓库里的网址是 GitHub Pages 地址；Netlify 工作流在部署前会自动把它替换成 Netlify 地址。
