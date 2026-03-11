# GitHub Pages 部署详细指南

## 📋 前提条件

- ✅ 项目文件已准备好
- ✅ Git已初始化
- ✅ 需要GitHub账号(如果没有,我会教你注册)

---

## 🚀 部署步骤

### 第一步: 创建GitHub账号(如果已有账号可跳过)

#### 1.1 访问GitHub
打开浏览器访问: https://github.com

#### 1.2 注册账号
1. 点击右上角 **"Sign up"**(注册)
2. 填写信息:
   - Email: 你的邮箱
   - Password: 设置密码
   - Username: 设置用户名(英文)
3. 完成验证(拼图验证)
4. 点击 **"Create account"**
5. 到邮箱验证账号

---

### 第二步: 创建GitHub仓库

#### 2.1 登录GitHub
使用刚注册的账号登录

#### 2.2 创建新仓库
1. 点击右上角 **"+"** 号
2. 选择 **"New repository"**(新建仓库)

#### 2.3 填写仓库信息
- **Repository name**: `pokemon-dex`
- **Description**: `宝可梦图鉴 - 包含记忆翻牌游戏`
- **可见性**: 选择 **"Public"**(公开,免费版只能部署公开仓库)
- **不要勾选** "Add a README file"(我们已经有了)
- 点击 **"Create repository"**

---

### 第三步: 上传项目到GitHub

#### 方法A: 使用Git命令推送(推荐)

在终端执行以下命令:

```bash
# 进入项目目录
cd /Users/calvin/CodeBuddy/Claw/pokemon-dex

# 设置Git用户信息(如果还没设置)
git config --global user.name "你的GitHub用户名"
git config --global user.email "你的GitHub邮箱"

# 添加远程仓库(替换成你的用户名)
git remote add origin https://github.com/你的用户名/pokemon-dex.git

# 推送代码到GitHub
git branch -M main
git push -u origin main
```

**重要**: 将命令中的 `你的用户名` 替换成你的实际GitHub用户名!

#### 方法B: 使用GitHub Desktop(更简单)

1. 下载安装 GitHub Desktop: https://desktop.github.com
2. 打开 GitHub Desktop
3. 登录你的GitHub账号
4. 点击 **"Add"** → **"Add Existing Repository"**
5. 选择项目文件夹: `/Users/calvin/CodeBuddy/Claw/pokemon-dex`
6. 点击 **"Create and Add"**
7. 点击 **"Publish repository"**
8. Repository name: `pokemon-dex`
9. 取消勾选 "Keep this code private"(保持公开)
10. 点击 **"Publish Repository"**

---

### 第四步: 启用GitHub Pages

#### 4.1 打开仓库设置
1. 在GitHub仓库页面
2. 点击 **"Settings"**(设置)标签

#### 4.2 找到Pages设置
1. 在左侧菜单找到 **"Pages"**
2. 或滚动到页面下方找到 **"GitHub Pages"**

#### 4.3 配置Pages
1. **Source**: 选择 **"Deploy from a branch"**
2. **Branch**: 选择 **"main"**
3. **Folder**: 选择 **"/ (root)"**
4. 点击 **"Save"**

#### 4.4 等待部署
- 页面会显示蓝色提示条
- 等待1-3分钟
- 页面刷新后会显示绿色提示:
  ```
  Your site is live at https://你的用户名.github.io/pokemon-dex/
  ```

---

### 第五步: 访问你的网站

部署完成后,你的网站地址是:
```
https://你的用户名.github.io/pokemon-dex/
```

例如:
- 如果你的用户名是 `calvin`
- 网站地址就是: `https://calvin.github.io/pokemon-dex/`

---

## ⏱️ 时间预估

- 创建GitHub账号: 5分钟
- 创建仓库: 1分钟
- 上传项目: 2分钟
- 启用Pages: 1分钟
- 等待部署: 1-3分钟

**总计: 约10-15分钟**

---

## 🎯 快速检查清单

完成每一步后打勾:

- [ ] 注册GitHub账号
- [ ] 验证邮箱
- [ ] 创建新仓库 `pokemon-dex`
- [ ] 设置Git用户信息
- [ ] 推送代码到GitHub
- [ ] 在Settings中找到Pages
- [ ] 配置Pages(Source: main)
- [ ] 等待部署完成
- [ ] 访问网站地址

---

## ❓ 常见问题

### Q1: 推送代码时提示需要登录?
**解决方案**:
```bash
# 方式1: 使用GitHub CLI
brew install gh
gh auth login

# 方式2: 使用Personal Access Token
# 1. GitHub → Settings → Developer settings → Personal access tokens
# 2. 生成新token
# 3. 推送时用token代替密码
```

### Q2: Pages部署失败?
**检查**:
- 仓库必须是Public(公开)
- 确保index.html在根目录
- 检查main分支是否有内容

### Q3: 网站显示404?
**可能原因**:
- 部署还没完成,等待几分钟
- 地址拼写错误
- Pages没有正确启用

### Q4: 如何更新网站?
```bash
# 修改代码后
git add .
git commit -m "更新内容"
git push

# GitHub Pages会自动重新部署
```

---

## 💡 优化建议

### 1. 添加网站图标
在index.html的`<head>`中添加:
```html
<link rel="icon" type="image/png" href="favicon.png">
```

### 2. 优化SEO
添加meta标签:
```html
<meta name="description" content="宝可梦图鉴 - 查看宝可梦信息,玩记忆游戏">
<meta name="keywords" content="宝可梦,图鉴,游戏,Pokemon,Pokedex">
```

### 3. 自定义域名(可选)
在Pages设置中可以添加自定义域名

---

## 🎉 部署成功后

恭喜!你的宝可梦图鉴已经上线! 🎊

现在你可以:
1. 📱 在任何设备访问
2. 🔗 分享给朋友
3. 🌐 添加到简历
4. 📊 查看访问统计(GitHub Insights)
5. 🔄 持续更新改进

---

## 📞 需要帮助?

如果你在某个步骤遇到问题,告诉我:
1. 你现在在哪一步?
2. 看到了什么错误提示?
3. 截图给我看

我会立即帮你解决!
