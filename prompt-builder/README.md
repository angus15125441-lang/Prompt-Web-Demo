# 🚗 Car Design Prompt Builder MVP

一个专业的汽车设计 Prompt 生成工具，帮助设计师和创作者快速组合生成式 AI 汽车设计的英文提示词。

## ✨ 功能特性

### 核心功能
- **🎨 多维度配置**
  - 车型类型选择（轿车/SUV/跑车/概念车等）
  - 视角选择（前视/侧视/俯视/动态角度等）
  - 设计风格（未来主义/极简/肌肉感/复古等）
  - 环境与光照（影棚/城市夜景/沙漠日落等）

- **⚡ 实时生成**
  - 配置项改变时立即生成完整英文 Prompt
  - 专业的汽车渲染提示词结构
  - 自动添加技术关键词优化

- **📋 便捷操作**
  - 一键复制到剪贴板
  - 可视化反馈（复制成功提示）
  - 支持自定义细节补充

- **🎯 预留接口**
  - 图像预览区域占位
  - 便于后续接入图像生成 API

## 🛠 技术栈

- **前端框架**: 纯 HTML5 + CSS3 + 原生 JavaScript
- **样式方案**: Tailwind CSS (CDN) + 自定义 CSS
- **响应式设计**: 桌面端优先，移动端适配
- **无构建依赖**: 直接在浏览器运行

## 📦 项目结构

```
prompt-builder/
├── index.html          # 主页面（单页应用）
├── script.js           # JavaScript 核心逻辑
├── style.css           # 自定义样式
└── README.md           # 项目文档
```

## 🚀 快速开始

### 方法一：直接打开（推荐）
```bash
# 直接在浏览器中打开 index.html
open prompt-builder/index.html

# 或者双击 index.html 文件
```

### 方法二：使用本地服务器
```bash
# 使用 Python 3
cd prompt-builder
python3 -m http.server 8000

# 使用 Python 2
python -m SimpleHTTPServer 8000

# 使用 Node.js (需安装 http-server)
npx http-server -p 8000

# 访问 http://localhost:8000
```

### 方法三：使用 VS Code
```bash
# 安装 Live Server 扩展后
# 右键 index.html -> Open with Live Server
```

## 💡 使用指南

1. **选择配置**
   - 在左侧面板选择车型、视角、风格、环境
   - 可选：在细节补充框添加额外描述（如 "carbon fiber body, LED headlights"）

2. **查看生成**
   - 右侧实时显示组合后的完整英文 Prompt
   - Prompt 格式专为 AI 图像生成优化

3. **复制使用**
   - 点击 "Copy to Clipboard" 按钮
   - 粘贴到 Midjourney、DALL-E、Stable Diffusion 等工具

4. **导出图像**
   - 将 Prompt 粘贴到 AI 工具生成图像
   - （未来版本将支持直接预览）

## 🎨 Prompt 示例

### 示例 1：未来主义电动概念车
```
A futuristic electric concept car in front 3/4 view,
studio lighting with dark background.

Professional automotive photography, highly detailed,
photorealistic rendering, 8k resolution, studio quality.

Sharp focus, perfect reflections, premium materials,
cinematic composition, award-winning design.
```

### 示例 2：赛博朋克跑车
```
A aggressive sports car in dynamic angle,
cyberpunk city with rain.

Professional automotive photography, highly detailed,
photorealistic rendering, 8k resolution, studio quality.

Additional details: neon underglow, carbon fiber body,
LED matrix headlights
```

## 🔮 后续计划

### 短期计划（v1.1）
- [ ] 添加更多车型和风格选项
- [ ] 支持 Prompt 历史记录
- [ ] 导出/导入配置 JSON
- [ ] 暗黑/明亮主题切换

### 中期计划（v2.0）
- [ ] 接入图像生成 API
  - Midjourney API
  - DALL-E 3 API
  - Stable Diffusion WebUI API
- [ ] 实时图像预览
- [ ] 批量生成功能

### 长期计划（v3.0）
- [ ] 多语言支持（中英日韩）
- [ ] AI 辅助 Prompt 优化
- [ ] 社区分享功能
- [ ] Prompt 模板库

## 🎯 适用场景

- **汽车设计师**: 快速生成设计概念参考
- **3D 建模师**: 获取渲染风格灵感
- **游戏开发**: 概念车设计原型
- **营销团队**: 广告视觉素材创意
- **AI 艺术创作**: 汽车主题作品生成

## 🌟 特色亮点

1. **专业化**: 针对汽车设计领域优化
2. **零门槛**: 无需编程，开箱即用
3. **轻量级**: 无依赖，加载速度快
4. **可扩展**: 代码结构清晰，易于二次开发

## 🐛 已知问题

- 移动端样式可进一步优化
- 剪贴板 API 在部分旧浏览器可能不支持（已提供降级方案）

## 📄 License

MIT License - 可自由用于个人和商业项目

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题或建议，请通过 GitHub Issues 反馈。

---

**Built with ❤️ for Automotive Design Community**
