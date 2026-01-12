# 快速启动指南

## 🚀 5 分钟快速开始

### 1. 启动开发服务器

\`\`\`bash
cd /Users/henrifox/Desktop/codeEx/MobileProj
npm start
\`\`\`

### 2. 选择运行平台

启动后，按以下键选择平台：
- 按 `i` - 在 iOS 模拟器运行
- 按 `a` - 在 Android 模拟器运行
- 按 `w` - 在浏览器运行
- 扫描二维码 - 在真机运行（需要 Expo Go App）

### 3. 开始使用

1. 应用启动后，点击"创建宠物"
2. 系统会自动创建一只名为"小喵"的橘猫
3. 尝试点击各种交互按钮：
   - 🍖 喂食 - 恢复饥饿值
   - 🎾 玩耍 - 提升快乐值
   - 🛁 清洁 - 提升健康值
   - 😴 睡觉 - 恢复能量值
   - 👋 抚摸 - 随机提升属性
   - 💬 对话 - 了解状态

---

## 📱 真机测试

### iOS 设备

1. 在 App Store 下载 [Expo Go](https://apps.apple.com/app/expo-go/id982107779)
2. 确保手机和电脑在同一 Wi-Fi
3. 运行 \`npm start\`
4. 使用 iPhone 相机扫描二维码
5. 在 Expo Go 中打开应用

### Android 设备

1. 在 Google Play 下载 Expo Go
2. 确保手机和电脑在同一 Wi-Fi
3. 运行 \`npm start\`
4. 在 Expo Go 中扫描二维码

---

## 🎮 功能测试清单

### 基础功能
- [ ] 创建宠物
- [ ] 查看宠物信息（名称、类型、性格、等级）
- [ ] 查看属性条（饥饿、快乐、健康、能量、经验）
- [ ] 点击喂食按钮
- [ ] 点击玩耍按钮
- [ ] 点击清洁按钮
- [ ] 点击睡觉按钮
- [ ] 点击抚摸按钮
- [ ] 点击对话按钮

### 高级功能
- [ ] 观察属性变化
- [ ] 测试冷却时间（按钮会显示倒计时）
- [ ] 测试能量不足提示（玩耍消耗能量）
- [ ] 关闭应用后重新打开，数据已保存
- [ ] 观察宠物情绪变化（表情会改变）
- [ ] 等待宠物升级（经验值满 100）

---

## 🔧 常用命令

\`\`\`bash
# 开发
npm start              # 启动开发服务器
npm run ios            # iOS 模拟器
npm run android        # Android 模拟器
npm run web            # Web 浏览器

# 清理
rm -rf node_modules    # 删除依赖
npm install            # 重新安装
npx expo start -c      # 清除缓存启动

# 检查
npx expo doctor        # 检查项目健康
\`\`\`

---

## 📖 文档导航

- [README.md](README.md) - 项目说明和详细使用指南
- [PROJECT_PLAN.md](PROJECT_PLAN.md) - 完整项目计划和技术架构
- [DEPLOYMENT.md](DEPLOYMENT.md) - 从开发到上架的完整流程
- [SUMMARY.md](SUMMARY.md) - 项目完成总结

---

## ❓ 遇到问题？

### 常见问题

**Q: 启动失败？**
\`\`\`bash
# 清除缓存重试
npx expo start -c
\`\`\`

**Q: 模块找不到？**
\`\`\`bash
# 重新安装依赖
rm -rf node_modules
npm install
\`\`\`

**Q: 端口被占用？**
\`\`\`bash
# 杀死占用端口的进程
lsof -ti:8081 | xargs kill -9
\`\`\`

**Q: 真机无法连接？**
- 确保手机和电脑在同一 Wi-Fi
- 检查防火墙设置
- 尝试使用隧道模式：\`npx expo start --tunnel\`

---

## 🎯 下一步

1. ✅ 运行应用并测试所有功能
2. 📱 在真机上测试
3. 🎨 准备 App 图标和截图
4. 📝 编写隐私政策
5. 🚀 开始上架流程（参考 [DEPLOYMENT.md](DEPLOYMENT.md)）

---

**祝你玩得开心！** 🐾
