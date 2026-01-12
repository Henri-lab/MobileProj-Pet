# 虚拟宠物 (Virtual Pet)

一个使用 Expo + React Native + TypeScript 开发的电子宠物 iOS 应用。

## 功能特性

- 🐱 **多种宠物类型**: 猫、狗、兔子
- 🎭 **性格系统**: 活泼、安静、贪吃、懒惰
- 📊 **属性系统**: 饥饿、快乐、健康、能量、等级、经验
- 🎮 **丰富交互**: 喂食、玩耍、清洁、睡觉、抚摸、对话
- 💾 **数据持久化**: 自动保存，支持离线计算
- 🌐 **跨平台支持**: iOS、Android、Web

## 技术栈

- **框架**: Expo SDK 54+
- **语言**: TypeScript
- **UI**: React Native
- **状态管理**: React Context API
- **存储**: AsyncStorage
- **导航**: Expo Router
- **动画**: React Native Reanimated

## 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn
- iOS 模拟器（Xcode）或 Android 模拟器
- Expo Go App（用于真机测试）

### 安装依赖

\`\`\`bash
npm install
\`\`\`

### 启动开发服务器

\`\`\`bash
# 启动开发服务器
npm start

# 在 iOS 模拟器运行
npm run ios

# 在 Android 模拟器运行
npm run android

# 在浏览器运行
npm run web
\`\`\`

### 真机测试

1. 在手机上安装 [Expo Go](https://expo.dev/go)
2. 运行 \`npm start\`
3. 扫描终端显示的二维码

## 项目结构

\`\`\`
virtual-pet/
├── app/                          # Expo Router 路由
│   ├── (tabs)/                   # Tab 导航
│   │   └── index.tsx            # 主页
│   └── _layout.tsx              # 根布局
├── src/
│   ├── types/                   # TypeScript 类型
│   │   ├── pet.types.ts        # 宠物类型
│   │   └── interaction.types.ts # 交互类型
│   ├── contexts/                # React Context
│   │   └── PetContext.tsx      # 宠物状态管理
│   ├── utils/                   # 工具函数
│   │   ├── constants.ts        # 常量配置
│   │   ├── petLogic.ts         # 宠物逻辑
│   │   └── storage.ts          # 数据存储
│   └── assets/                  # 静态资源
├── components/                  # 可复用组件
│   ├── Pet/                    # 宠物组件
│   ├── UI/                     # UI 组件
│   └── Interactions/           # 交互组件
├── app.json                     # Expo 配置
├── eas.json                     # EAS Build 配置
└── package.json
\`\`\`

## 开发指南

### 添加新宠物类型

1. 在 \`src/types/pet.types.ts\` 中添加新的 \`PetType\`
2. 更新 \`getPetTypeName\` 函数
3. 在 \`PetDisplay.tsx\` 中添加对应的表情

### 添加新交互

1. 在 \`src/types/interaction.types.ts\` 中添加新的 \`InteractionType\`
2. 在 \`getInteractionConfig\` 中配置交互效果
3. 交互会自动显示在主界面

### 修改属性衰减速率

在 \`src/utils/constants.ts\` 中修改 \`DECAY_RATES\` 配置。

## 打包与发布

### 使用 EAS Build（推荐）

#### 1. 安装 EAS CLI

\`\`\`bash
npm install -g eas-cli
\`\`\`

#### 2. 登录 Expo 账号

\`\`\`bash
eas login
\`\`\`

#### 3. 配置项目

\`\`\`bash
eas build:configure
\`\`\`

#### 4. 构建 iOS 版本

\`\`\`bash
# 开发版本（模拟器）
eas build --platform ios --profile development

# 预览版本（真机测试）
eas build --platform ios --profile preview

# 生产版本（App Store）
eas build --platform ios --profile production
\`\`\`

#### 5. 提交到 App Store

\`\`\`bash
eas submit --platform ios
\`\`\`

### 本地构建（需要 Mac）

\`\`\`bash
# 1. 预构建原生项目
npx expo prebuild

# 2. 使用 Xcode 打开项目
open ios/VirtualPet.xcworkspace

# 3. 在 Xcode 中配置签名和打包
# 4. Archive 并上传到 App Store Connect
\`\`\`

## App Store 上架流程

### 1. 准备工作

- [ ] 注册 Apple Developer 账号（$99/年）
- [ ] 准备 App 图标（1024x1024）
- [ ] 准备截图（不同尺寸）
- [ ] 编写 App 描述
- [ ] 准备隐私政策 URL

### 2. App Store Connect 配置

1. 登录 [App Store Connect](https://appstoreconnect.apple.com)
2. 创建新 App
3. 填写 App 信息
   - 名称：虚拟宠物
   - 副标题：你的电子宠物伙伴
   - 类别：娱乐 / 游戏
   - 隐私政策 URL
4. 上传截图和预览视频
5. 填写版本信息
6. 提交审核

### 3. 审核注意事项

- ✅ 确保所有功能正常运行
- ✅ 无崩溃和严重 Bug
- ✅ 提供隐私政策
- ✅ 描述与实际功能一致
- ✅ 遵守 App Store 审核指南

## Web 部署

### 构建 Web 版本

\`\`\`bash
npx expo export:web
\`\`\`

### 部署到 Vercel

\`\`\`bash
# 安装 Vercel CLI
npm install -g vercel

# 部署
vercel --prod
\`\`\`

### 部署到 Netlify

1. 将 \`web-build\` 目录推送到 GitHub
2. 在 Netlify 中连接仓库
3. 设置构建命令：\`npx expo export:web\`
4. 设置发布目录：\`web-build\`

## 常见问题

### Q: 如何重置宠物数据？

A: 在设置页面点击"重置宠物"按钮，或手动清除应用数据。

### Q: 宠物属性下降太快怎么办？

A: 在 \`src/utils/constants.ts\` 中调整 \`DECAY_RATES\` 的值。

### Q: 如何添加音效？

A: 使用 \`expo-av\` 库，在交互时播放音效文件。

### Q: 支持多语言吗？

A: 目前仅支持中文，可以使用 \`i18n-js\` 添加多语言支持。

## 扩展功能路线图

### 短期
- [ ] 多语言支持
- [ ] 深色模式
- [ ] 音效与背景音乐
- [ ] 更多宠物表情动画

### 中期
- [ ] 多宠物系统
- [ ] 宠物商店（装饰、食物）
- [ ] 成就系统
- [ ] 数据统计

### 长期
- [ ] 社交功能（好友、排行榜）
- [ ] 云同步
- [ ] AR 互动
- [ ] 小游戏集合

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 联系方式

- 作者：Henri Fox
- 项目地址：[GitHub](https://github.com/yourusername/virtual-pet)

---

**祝你和你的虚拟宠物玩得开心！** 🐾
