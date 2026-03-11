# 部署指南

## 📋 部署前检查清单

✅ **项目文件** (已准备)
- index.html - 主页面
- style.css - 样式文件
- app.js - 主逻辑
- memory-game.html - 记忆游戏页面
- memory-game.css - 记忆游戏样式
- memory-game.js - 记忆游戏逻辑
- README.md - 项目说明
- package.json - 项目配置
- .gitignore - Git忽略文件

✅ **项目特点**
- 纯前端静态网站
- 无需后端服务器
- 使用 PokeAPI 获取数据
- 文件大小: 约84KB
- 响应式设计

---

## 🚀 部署方案对比

### 方案一: EdgeOne Pages (推荐⭐)
**适合场景**: 前端项目快速部署
**优点**:
- ✅ 免费使用
- ✅ 自动HTTPS
- ✅ CDN加速
- ✅ 自定义域名
- ✅ 部署简单

**步骤**:
1. 点击 IDE 右侧的"集成"按钮
2. 选择 "EdgeOne Pages"
3. 登录/注册账号
4. 选择项目目录部署
5. 获得线上访问地址

---

### 方案二: GitHub Pages (免费)
**适合场景**: 开源项目展示
**优点**:
- ✅ 完全免费
- ✅ 版本控制
- ✅ 自定义域名
- ✅ HTTPS支持

**步骤**:
```bash
# 1. 创建GitHub仓库
# 访问 https://github.com/new

# 2. 初始化Git并推送
cd /Users/calvin/CodeBuddy/Claw/pokemon-dex
git init
git add .
git commit -m "Initial commit: 宝可梦图鉴"
git branch -M main
git remote add origin https://github.com/你的用户名/pokemon-dex.git
git push -u origin main

# 3. 启用GitHub Pages
# Settings → Pages → Source: main branch → Save

# 4. 访问地址
# https://你的用户名.github.io/pokemon-dex
```

---

### 方案三: Vercel (免费)
**适合场景**: 现代前端项目
**优点**:
- ✅ 免费使用
- ✅ 自动部署
- ✅ 全球CDN
- ✅ 预览环境

**步骤**:
1. 访问 https://vercel.com
2. 使用GitHub账号登录
3. 点击 "Import Project"
4. 选择你的GitHub仓库
5. 自动部署完成

---

### 方案四: Netlify (免费)
**适合场景**: 静态网站托管
**优点**:
- ✅ 免费使用
- ✅ 拖拽部署
- ✅ 表单处理
- ✅ 无服务器函数

**步骤**:
1. 访问 https://www.netlify.com
2. 注册账号
3. 拖拽项目文件夹到页面
4. 立即获得访问地址

---

## 🎯 推荐方案

### 新手推荐: EdgeOne Pages
- 最简单的部署方式
- 直接在IDE中操作
- 一键部署,无需额外配置

### 开发者推荐: GitHub Pages + Vercel
- GitHub托管代码
- Vercel自动部署
- 支持团队协作

---

## 📝 部署后注意事项

### 1. API跨域问题
项目使用 PokeAPI,已支持CORS,无需额外配置。

### 2. 性能优化建议
- ✅ 图片使用 lazy loading
- ✅ CSS/JS已压缩
- ✅ 使用CDN加速

### 3. 自定义域名 (可选)
如果需要自定义域名,需要在部署平台配置:
- 添加CNAME记录
- 配置DNS解析
- 启用HTTPS

---

## 🔧 本地测试

部署前建议本地测试:

```bash
# 方式1: Python服务器
cd /Users/calvin/CodeBuddy/Claw/pokemon-dex
python3 -m http.server 8080

# 方式2: Node.js服务器
npx http-server -p 8080

# 访问
# http://localhost:8080
```

---

## ❓ 常见问题

**Q: 部署后图片不显示?**
A: 检查图片URL是否正确,PokeAPI的图片应该可以正常访问。

**Q: API请求失败?**
A: PokeAPI支持CORS,如果失败可能是网络问题或API限制。

**Q: 如何更新网站?**
A: 修改代码后重新推送,或重新部署即可。

**Q: 需要购买服务器吗?**
A: 不需要!这是纯前端项目,免费托管平台完全够用。

---

## 📞 需要帮助?

选择一个部署方案,我可以帮你:
1. 详细指导每一步操作
2. 解决部署过程中的问题
3. 配置自定义域名
4. 优化性能

告诉我你想用哪个方案,我来帮你完成部署! 🚀
