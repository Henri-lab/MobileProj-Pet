# 电子宠物 iOS App 项目计划

## 项目概述

**项目名称**: Virtual Pet (虚拟宠物)
**技术栈**: Expo + React Native + TypeScript
**目标平台**: iOS (优先), 可扩展至 Android 和 Web
**开发目标**: 完整走通从开发、调试、打包到上架 App Store 的全流程

---

## 一、技术架构

### 1.1 核心技术选型

- **框架**: Expo SDK 54+ (Managed Workflow)
- **语言**: TypeScript
- **UI 库**: React Native + Expo Vector Icons
- **状态管理**: React Context API + AsyncStorage (可扩展至 Zustand/Redux)
- **动画**: React Native Reanimated 3
- **持久化**: Expo SecureStore + AsyncStorage
- **导航**: Expo Router (基于 React Navigation)

### 1.2 为什么选择 Expo?

1. **快速开发**: 无需配置原生代码，开箱即用
2. **跨平台**: 一套代码支持 iOS、Android、Web
3. **OTA 更新**: 支持热更新，无需重新提交 App Store
4. **丰富的 API**: 内置传感器、通知、存储等功能
5. **EAS Build**: 云端构建服务，无需 Mac 也能打包 iOS

---

## 二、功能设计

### 2.1 核心功能（MVP）

#### 宠物系统
- **外貌系统**
  - 宠物类型：猫、狗、兔子（可扩展）
  - 颜色变体：3-5 种颜色
  - 表情状态：开心、悲伤、饥饿、困倦、生病

- **属性系统**
  - 饥饿值 (0-100)
  - 快乐值 (0-100)
  - 健康值 (0-100)
  - 能量值 (0-100)
  - 等级系统 (1-99)
  - 经验值

- **性格系统**
  - 活泼型：互动频繁，消耗快
  - 安静型：互动少，消耗慢
  - 贪吃型：饥饿值下降快
  - 懒惰型：能量恢复慢

#### 交互功能
- **基础交互**
  - 喂食：恢复饥饿值
  - 玩耍：提升快乐值，消耗能量
  - 清洁：提升健康值
  - 睡觉：恢复能量值

- **高级交互**
  - 抚摸：随机提升属性
  - 对话：显示宠物状态提示
  - 小游戏：互动小游戏获取经验

#### UI 界面
- **主界面**
  - 宠物展示区（动画）
  - 属性条显示
  - 交互按钮组

- **菜单界面**
  - 宠物信息
  - 设置选项
  - 成就系统（预留）

### 2.2 扩展功能（后期）

- 多宠物系统
- 宠物商店（装饰、食物）
- 社交功能（好友、排行榜）
- 通知提醒（宠物需要照顾）
- 数据云同步
- AR 互动（Expo Camera）
- 小游戏集合

---

## 三、项目结构

```
virtual-pet/
├── app/                          # Expo Router 路由目录
│   ├── (tabs)/                   # Tab 导航
│   │   ├── index.tsx            # 主页（宠物界面）
│   │   ├── profile.tsx          # 宠物信息
│   │   └── settings.tsx         # 设置
│   ├── _layout.tsx              # 根布局
│   └── +not-found.tsx           # 404 页面
│
├── src/
│   ├── components/              # 可复用组件
│   │   ├── Pet/                # 宠物相关组件
│   │   │   ├── PetDisplay.tsx  # 宠物展示
│   │   │   ├── PetStats.tsx    # 属性条
│   │   │   └── PetAnimation.tsx # 动画组件
│   │   ├── UI/                 # UI 组件
│   │   │   ├── Button.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── Modal.tsx
│   │   └── Interactions/       # 交互组件
│   │       ├── FeedButton.tsx
│   │       ├── PlayButton.tsx
│   │       └── CleanButton.tsx
│   │
│   ├── types/                   # TypeScript 类型定义
│   │   ├── pet.types.ts        # 宠物类型
│   │   ├── interaction.types.ts # 交互类型
│   │   └── game.types.ts       # 游戏类型
│   │
│   ├── contexts/                # React Context
│   │   ├── PetContext.tsx      # 宠物状态管理
│   │   └── GameContext.tsx     # 游戏全局状态
│   │
│   ├── hooks/                   # 自定义 Hooks
│   │   ├── usePet.ts           # 宠物逻辑
│   │   ├── useStats.ts         # 属性计算
│   │   └── useStorage.ts       # 数据持久化
│   │
│   ├── utils/                   # 工具函数
│   │   ├── petLogic.ts         # 宠物逻辑计算
│   │   ├── storage.ts          # 存储工具
│   │   └── constants.ts        # 常量配置
│   │
│   ├── assets/                  # 静态资源
│   │   ├── images/             # 图片资源
│   │   │   ├── pets/           # 宠物图片
│   │   │   └── icons/          # 图标
│   │   └── animations/         # 动画资源
│   │
│   └── styles/                  # 样式文件
│       ├── theme.ts            # 主题配置
│       └── globalStyles.ts     # 全局样式
│
├── app.json                     # Expo 配置
├── eas.json                     # EAS Build 配置
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

---

## 四、开发流程

### 阶段 1: 项目初始化 ✅

**任务清单**:
- [x] 检查开发环境（Node.js, npm）
- [ ] 初始化 Expo 项目
- [ ] 配置 TypeScript
- [ ] 设置 ESLint + Prettier
- [ ] 创建项目目录结构
- [ ] 初始化 Git 仓库

**命令**:
```bash
# 创建 Expo 项目
npx create-expo-app@latest virtual-pet --template tabs

# 安装依赖
cd virtual-pet
npm install

# 安装额外依赖
npm install @react-native-async-storage/async-storage
npm install react-native-reanimated
npm install expo-secure-store
```

---

### 阶段 2: 核心数据模型

**任务清单**:
- [ ] 定义宠物类型接口
- [ ] 定义属性系统
- [ ] 定义性格系统
- [ ] 实现宠物逻辑计算
- [ ] 实现数据持久化

**核心类型示例**:
```typescript
// src/types/pet.types.ts
export enum PetType {
  CAT = 'cat',
  DOG = 'dog',
  RABBIT = 'rabbit'
}

export enum PetPersonality {
  ENERGETIC = 'energetic',  // 活泼
  CALM = 'calm',            // 安静
  GREEDY = 'greedy',        // 贪吃
  LAZY = 'lazy'             // 懒惰
}

export interface PetStats {
  hunger: number;      // 0-100
  happiness: number;   // 0-100
  health: number;      // 0-100
  energy: number;      // 0-100
  level: number;       // 1-99
  experience: number;  // 0-100
}

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  personality: PetPersonality;
  color: string;
  stats: PetStats;
  createdAt: number;
  lastInteraction: number;
}
```

---

### 阶段 3: UI 组件开发

**任务清单**:
- [ ] 创建宠物展示组件
- [ ] 创建属性条组件
- [ ] 创建交互按钮组件
- [ ] 实现基础动画
- [ ] 响应式布局适配

**技术要点**:
- 使用 React Native Reanimated 实现流畅动画
- 使用 Expo Vector Icons 提供图标
- 支持深色模式（可选）

---

### 阶段 4: 状态管理与逻辑

**任务清单**:
- [ ] 实现 PetContext 状态管理
- [ ] 实现交互逻辑（喂食、玩耍等）
- [ ] 实现属性自动衰减系统
- [ ] 实现等级与经验系统
- [ ] 实现数据自动保存

**核心逻辑**:
```typescript
// 属性衰减规则
- 饥饿值：每小时 -5
- 快乐值：每小时 -3
- 能量值：玩耍时消耗，睡觉时恢复
- 健康值：其他属性过低时下降

// 性格影响
- 活泼型：快乐值衰减 +50%
- 安静型：快乐值衰减 -30%
- 贪吃型：饥饿值衰减 +50%
- 懒惰型：能量恢复 -30%
```

---

### 阶段 5: 本地测试

**任务清单**:
- [ ] 安装 Expo Go App（iOS）
- [ ] 启动开发服务器
- [ ] 扫码在真机测试
- [ ] 使用 iOS 模拟器测试
- [ ] 测试所有交互功能
- [ ] 测试数据持久化
- [ ] 性能优化

**测试命令**:
```bash
# 启动开发服务器
npx expo start

# 在 iOS 模拟器运行
npx expo start --ios

# 在 Android 模拟器运行（可选）
npx expo start --android

# Web 预览（可选）
npx expo start --web
```

---

### 阶段 6: App Store 配置

**任务清单**:
- [ ] 配置 app.json
- [ ] 设置 App 图标
- [ ] 设置启动画面
- [ ] 配置隐私权限说明
- [ ] 准备 App Store 截图
- [ ] 编写 App 描述

**app.json 关键配置**:
```json
{
  "expo": {
    "name": "Virtual Pet",
    "slug": "virtual-pet",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.yourcompany.virtualpet",
      "buildNumber": "1",
      "infoPlist": {
        "NSCameraUsageDescription": "用于 AR 互动功能（可选）",
        "NSPhotoLibraryUsageDescription": "保存宠物照片"
      }
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.yourcompany.virtualpet"
    }
  }
}
```

---

### 阶段 7: 打包与发布

#### 7.1 使用 EAS Build（推荐）

**前置条件**:
- 注册 Expo 账号
- 注册 Apple Developer 账号（$99/年）
- 安装 EAS CLI

**步骤**:
```bash
# 1. 安装 EAS CLI
npm install -g eas-cli

# 2. 登录 Expo 账号
eas login

# 3. 配置 EAS Build
eas build:configure

# 4. 构建 iOS 版本（云端构建）
eas build --platform ios

# 5. 提交到 App Store
eas submit --platform ios
```

#### 7.2 本地构建（需要 Mac）

```bash
# 1. 预构建原生项目
npx expo prebuild

# 2. 使用 Xcode 打开项目
open ios/VirtualPet.xcworkspace

# 3. 在 Xcode 中配置签名和打包
# 4. Archive 并上传到 App Store Connect
```

---

## 五、上架 App Store 流程

### 5.1 App Store Connect 配置

1. **创建 App**
   - 登录 [App Store Connect](https://appstoreconnect.apple.com)
   - 点击"我的 App" → "+"
   - 填写 App 信息（名称、Bundle ID、语言）

2. **填写 App 信息**
   - App 名称
   - 副标题
   - 隐私政策 URL（必需）
   - 类别：娱乐 / 游戏
   - 年龄分级

3. **上传截图**
   - 6.5 英寸（iPhone 14 Pro Max）：至少 3 张
   - 5.5 英寸（iPhone 8 Plus）：至少 3 张
   - 12.9 英寸（iPad Pro）：可选

4. **提交审核**
   - 上传构建版本
   - 填写审核信息
   - 提交审核（通常 1-3 天）

### 5.2 审核注意事项

- **隐私政策**: 必须提供隐私政策 URL
- **测试账号**: 如需登录功能，提供测试账号
- **功能完整**: 确保所有功能可用，无崩溃
- **内容合规**: 无暴力、色情等违规内容
- **元数据准确**: 描述与实际功能一致

---

## 六、Web 端支持（可选）

Expo 天然支持 Web 端，只需：

```bash
# 启动 Web 开发服务器
npx expo start --web

# 构建 Web 版本
npx expo export:web

# 部署到 Vercel/Netlify
# 将 web-build 目录部署即可
```

**注意事项**:
- 某些原生 API 在 Web 端不可用（如传感器）
- 需要适配响应式布局
- 使用 Platform.OS 判断平台

---

## 七、开发时间线（参考）

| 阶段 | 任务 | 预计工作量 |
|------|------|-----------|
| 1 | 项目初始化 | 完成 |
| 2 | 数据模型设计 | 核心开发 |
| 3 | UI 组件开发 | 核心开发 |
| 4 | 逻辑实现 | 核心开发 |
| 5 | 本地测试 | 测试阶段 |
| 6 | App Store 配置 | 发布准备 |
| 7 | 打包上架 | 发布阶段 |

---

## 八、技术难点与解决方案

### 8.1 属性自动衰减

**问题**: App 关闭后如何计算属性变化？

**解决方案**:
```typescript
// 记录最后交互时间
const lastInteraction = Date.now();

// 重新打开 App 时计算时间差
const timePassed = Date.now() - lastInteraction;
const hoursPassed = timePassed / (1000 * 60 * 60);

// 根据时间差计算属性衰减
const hungerDecay = hoursPassed * 5;
newHunger = Math.max(0, oldHunger - hungerDecay);
```

### 8.2 动画性能优化

**问题**: 复杂动画导致卡顿

**解决方案**:
- 使用 React Native Reanimated（运行在 UI 线程）
- 避免在动画中使用 setState
- 使用 useMemo 缓存计算结果

### 8.3 数据持久化

**问题**: 如何可靠保存数据？

**解决方案**:
```typescript
// 使用 AsyncStorage 保存非敏感数据
import AsyncStorage from '@react-native-async-storage/async-storage';

// 使用 SecureStore 保存敏感数据（如用户 ID）
import * as SecureStore from 'expo-secure-store';

// 自动保存策略
useEffect(() => {
  const saveInterval = setInterval(() => {
    savePetData(pet);
  }, 30000); // 每 30 秒保存一次

  return () => clearInterval(saveInterval);
}, [pet]);
```

---

## 九、扩展性设计

### 9.1 模块化设计

- **宠物系统**: 独立模块，易于添加新宠物类型
- **交互系统**: 插件化设计，易于添加新交互
- **UI 组件**: 可复用，支持主题切换

### 9.2 数据结构扩展

```typescript
// 预留扩展字段
export interface Pet {
  // ... 现有字段
  customData?: Record<string, any>; // 自定义数据
  achievements?: string[];          // 成就系统
  inventory?: Item[];               // 物品系统
}
```

### 9.3 功能扩展路线图

**短期**:
- 多语言支持（i18n）
- 深色模式
- 音效与背景音乐

**中期**:
- 多宠物系统
- 宠物商店
- 成就系统

**长期**:
- 社交功能
- 云同步
- AR 互动

---

## 十、资源清单

### 10.1 开发工具

- **代码编辑器**: VS Code + React Native Tools
- **调试工具**: React Native Debugger / Flipper
- **设计工具**: Figma（UI 设计）
- **图标资源**: Expo Vector Icons / Ionicons

### 10.2 学习资源

- [Expo 官方文档](https://docs.expo.dev/)
- [React Native 官方文档](https://reactnative.dev/)
- [App Store 审核指南](https://developer.apple.com/app-store/review/guidelines/)
- [EAS Build 文档](https://docs.expo.dev/build/introduction/)

### 10.3 必需账号

- **Expo 账号**: 免费（EAS Build 有免费额度）
- **Apple Developer 账号**: $99/年（必需）
- **GitHub 账号**: 免费（代码托管）

---

## 十一、成功标准

### 11.1 功能完整性

- ✅ 宠物可以正常显示
- ✅ 所有交互功能正常
- ✅ 属性系统正常运作
- ✅ 数据可以持久化保存
- ✅ 无严重 Bug 和崩溃

### 11.2 性能指标

- 启动时间 < 3 秒
- 交互响应 < 100ms
- 内存占用 < 100MB
- 帧率稳定在 60fps

### 11.3 上架成功

- ✅ 通过 App Store 审核
- ✅ 可在 App Store 搜索到
- ✅ 用户可以正常下载安装
- ✅ 所有功能在生产环境正常

---

## 十二、下一步行动

1. **立即开始**: 初始化 Expo 项目
2. **第一个里程碑**: 完成宠物展示和基础交互
3. **持续迭代**: 根据测试反馈优化
4. **准备上架**: 完善 App Store 资料
5. **发布上线**: 提交审核并发布

---

## 附录：常用命令速查

```bash
# 开发
npx expo start              # 启动开发服务器
npx expo start --ios        # iOS 模拟器
npx expo start --android    # Android 模拟器
npx expo start --web        # Web 浏览器

# 构建
eas build --platform ios    # 构建 iOS
eas build --platform android # 构建 Android
eas build --platform all    # 构建所有平台

# 发布
eas submit --platform ios   # 提交到 App Store
eas update                  # OTA 热更新

# 工具
npx expo install            # 安装兼容依赖
npx expo doctor             # 检查项目健康
npx expo prebuild           # 生成原生代码
```

---

**项目状态**: 🚀 准备开始
**最后更新**: 2026-01-12
**维护者**: Henri Fox
