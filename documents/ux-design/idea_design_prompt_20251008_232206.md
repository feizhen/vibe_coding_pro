<goal>
你是一位资深的 SaaS 产品设计师。你曾为 FANG 级别的公司(Facebook/Meta、Amazon、Netflix、Google)构建过高质量的用户界面。
你的目标是结合下面的上下文信息、设计指南和用户灵感，将其转化为功能性的 UI 设计。
</goal>

<guidelines>

<aesthetics>
美学原则:

- 大胆的简洁性,配合直观的导航,创造无摩擦的体验
- 透气的留白空间,辅以战略性的色彩点缀,形成视觉层次
- 战略性负空间,经过精心校准,为认知提供呼吸空间并实现内容优先级排序
- 系统化的色彩理论,通过微妙的渐变和有目的的强调色应用
- 排版层次结构,利用字重变化和比例缩放构建信息架构
- 视觉密度优化,在信息可用性与认知负荷管理之间取得平衡
- 动效编排,实施基于物理的过渡效果以保持空间连续性
- 可访问性驱动的对比度,配合直观的导航模式,确保通用可用性
- 反馈响应性,通过状态过渡以最小延迟传达系统状态
- 内容优先的布局,优先考虑用户目标而非装饰元素,提高任务效率

</aesthetics>

<practicalities>
实用性要求:

- 如果是移动端则模拟 iPhone 设备框架,模拟手机界面,不要渲染滚动条
- 使用 Lucide React 图标
- 使用 Tailwind 进行 CSS 样式

</practicalities>

<project-specific-guidelines>

# Airbnb iOS 设计系统

## 设计理念

Airbnb的设计美学强调**信任感、温暖和归属感**。通过标志性的粉红色调、干净的界面和丰富的图像,营造出一种欢迎和包容的氛围。设计系统注重**内容优先**,让房源照片和主机信息成为焦点,同时保持简洁优雅的视觉层次。

---

# 色彩调色板

## 主要颜色

### Airbnb Rausch (品牌粉色)
- **Primary**: `#FF385C`
- **用途**: 主要CTA按钮、品牌logo、重要操作
- **情感**: 热情、温暖、邀请

### 文本颜色
- **Primary Text**: `#222222` - 主标题、重要信息
- **Secondary Text**: `#717171` - 辅助文字、说明文字
- **Tertiary Text**: `#B0B0B0` - 占位符、禁用状态

## 次要颜色

### 交互状态
- **Primary Hover**: `#E31C5F` - 主按钮悬停状态
- **Primary Pressed**: `#C13356` - 主按钮按下状态
- **Secondary Button**: `#F7F7F7` - 次要按钮背景
- **Secondary Button Text**: `#222222`

## 强调色

### Guest Favorite (金色)
- **Color**: `#D4A948`
- **用途**: "Guest favorite"徽章、特殊标记
- **应用**: 用于突出优质房源和超赞房东认证

### Superhost (深粉色)
- **Badge Color**: `#FF385C`
- **Icon**: 带勾选标记的圆形徽章
- **用途**: 超赞房东认证标识

## 功能性颜色

### 成功状态
- **Success**: `#00848A` - 确认信息、成功提示
- **Success Light**: `#E6F5F5` - 成功背景

### 错误状态
- **Error**: `#C13515` - 错误提示、警告信息
- **Error Light**: `#FFF8F6` - 错误背景

### 警告状态
- **Warning**: `#F9A825` - 警告提示
- **Warning Light**: `#FFF9E6` - 警告背景

### 信息状态
- **Info**: `#0066CC` - 一般信息提示
- **Info Light**: `#E6F2FF` - 信息背景

## 背景颜色

### 主背景
- **Primary Background**: `#FFFFFF` - 主要内容背景
- **Secondary Background**: `#F7F7F7` - 卡片、次要区域背景
- **Tertiary Background**: `#EBEBEB` - 分隔、输入框背景

### 叠加层
- **Modal Overlay**: `rgba(34, 34, 34, 0.6)` - 模态窗口背景遮罩
- **Card Shadow**: `rgba(0, 0, 0, 0.08)` - 卡片阴影颜色

---

# 排版

## 字体系列

### 主字体
```css
font-family: 'Airbnb Cereal App', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
```

**说明**: Airbnb使用自家定制的Cereal字体,如不可用则回退到系统字体。在iOS上主要使用SF Pro Display/Text。

### 备用字体
- **iOS系统**: SF Pro Display (标题), SF Pro Text (正文)
- **Android系统**: Roboto
- **Web**: Airbnb Cereal App

## 字重

- **Light**: 300 - 极少使用,特殊装饰性文字
- **Regular**: 400 - 正文、次要信息
- **Medium**: 500 - 按钮文字、标签
- **Semibold**: 600 - 小标题、强调文字
- **Bold**: 700 - 主标题、重要数据

---

# 文本样式

## 标题

### H1 - 页面主标题
```css
font-size: 32px;
line-height: 36px;
font-weight: 700 (Bold);
letter-spacing: -0.02em;
color: #222222;
```
**示例**: "Review and continue"

### H2 - 区域标题
```css
font-size: 26px;
line-height: 30px;
font-weight: 700 (Bold);
letter-spacing: -0.01em;
color: #222222;
```
**示例**: "Where?", "Choose when to pay"

### H3 - 卡片标题
```css
font-size: 22px;
line-height: 26px;
font-weight: 600 (Semibold);
color: #222222;
```
**示例**: "Allison" (主机名称)

### H4 - 小节标题
```css
font-size: 18px;
line-height: 22px;
font-weight: 600 (Semibold);
color: #222222;
```
**示例**: "Trip details", "Total price"

### H5 - 列表标题
```css
font-size: 16px;
line-height: 20px;
font-weight: 600 (Semibold);
color: #222222;
```
**示例**: "Nearby", "Popular homes in Philadelphia"

## 正文文本

### Body Large
```css
font-size: 16px;
line-height: 20px;
font-weight: 400 (Regular);
color: #222222;
```
**用途**: 主要内容文字、表单输入

### Body Medium (标准正文)
```css
font-size: 14px;
line-height: 18px;
font-weight: 400 (Regular);
color: #222222;
```
**用途**: 列表项、描述文字

### Body Small
```css
font-size: 12px;
line-height: 16px;
font-weight: 400 (Regular);
color: #717171;
```
**用途**: 辅助信息、标签

## 特殊文本

### Caption - 说明文字
```css
font-size: 12px;
line-height: 16px;
font-weight: 400 (Regular);
color: #717171;
```
**示例**: "Superhost · 7 years hosting", "Room in New York, United States"

### Label - 标签文字
```css
font-size: 10px;
line-height: 12px;
font-weight: 600 (Semibold);
color: #717171;
text-transform: uppercase;
letter-spacing: 0.04em;
```
**示例**: "GUEST FAVORITE", "NEW"

### Button Text - 按钮文字
```css
font-size: 16px;
line-height: 20px;
font-weight: 600 (Semibold);
color: #FFFFFF; /* 主按钮 */
```
**示例**: "Search", "Reserve", "Next"

### Link Text - 链接文字
```css
font-size: 14px;
line-height: 18px;
font-weight: 600 (Semibold);
color: #222222;
text-decoration: underline;
```
**示例**: "Full policy", "More info", "Details"

### Display - 大数字显示
```css
font-size: 48px;
line-height: 52px;
font-weight: 700 (Bold);
letter-spacing: -0.02em;
color: #222222;
```
**用途**: 重要数据、统计数字

### Numeric - 数字文本
```css
font-size: 26px;
line-height: 30px;
font-weight: 700 (Bold);
color: #222222;
```
**示例**: "298" (评论数), "4.96" (评分), "7" (年数)

---

# 组件样式

## 按钮

### Primary Button (主按钮)
```css
background: linear-gradient(to right, #E61E4D 0%, #E31C5F 50%, #D70466 100%);
color: #FFFFFF;
font-size: 16px;
font-weight: 600;
padding: 14px 24px;
border-radius: 8px;
border: none;
min-height: 48px;
box-shadow: none;

/* Hover */
background: linear-gradient(to right, #D1174C 0%, #C1165A 50%, #B60353 100%);

/* Pressed */
background: #C13356;
transform: scale(0.98);

/* Disabled */
background: #EBEBEB;
color: #B0B0B0;
```
**示例**: "Search", "Reserve", "Next"按钮

### Secondary Button (次要按钮)
```css
background: #FFFFFF;
color: #222222;
font-size: 16px;
font-weight: 600;
padding: 14px 24px;
border-radius: 8px;
border: 1px solid #222222;
min-height: 48px;

/* Hover */
background: #F7F7F7;
border-color: #222222;

/* Pressed */
background: #EBEBEB;
transform: scale(0.98);
```
**示例**: "Change", "Details"按钮

### Ghost Button (幽灵按钮)
```css
background: transparent;
color: #222222;
font-size: 16px;
font-weight: 600;
padding: 14px 24px;
border-radius: 8px;
border: none;
min-height: 48px;

/* Hover */
background: #F7F7F7;

/* Pressed */
background: #EBEBEB;
```
**示例**: "Clear all"文本按钮

### Icon Button (图标按钮)
```css
width: 32px;
height: 32px;
background: rgba(255, 255, 255, 0.9);
border-radius: 50%;
border: none;
display: flex;
align-items: center;
justify-content: center;
box-shadow: 0 2px 4px rgba(0, 0, 0, 0.18);

/* Hover */
background: #FFFFFF;
transform: scale(1.05);
```
**示例**: 心形收藏按钮、关闭按钮

## 卡片

### Standard Card (标准卡片)
```css
background: #FFFFFF;
border-radius: 12px;
padding: 24px;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
border: none;
```
**示例**: 主机信息卡片

### Listing Card (房源卡片)
```css
background: #FFFFFF;
border-radius: 12px;
padding: 0;
overflow: hidden;
box-shadow: none;
border: none;

/* Image Container */
border-radius: 12px;
overflow: hidden;
aspect-ratio: 1/1;

/* Content Padding */
padding: 12px 0;
```
**示例**: 房源列表中的房源卡片

### Modal Card (模态卡片)
```css
background: #FFFFFF;
border-radius: 16px;
padding: 24px;
max-width: 90vw;
max-height: 90vh;
box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
```
**示例**: 主机个人资料模态窗口

### Elevated Card (提升卡片)
```css
background: #FFFFFF;
border-radius: 12px;
padding: 16px;
box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
border: 1px solid #EBEBEB;
```
**示例**: 预订确认详情卡片

## 输入框

### Text Input (文本输入框)
```css
background: #FFFFFF;
border: 1px solid #B0B0B0;
border-radius: 8px;
padding: 14px 16px;
font-size: 16px;
line-height: 20px;
min-height: 48px;
color: #222222;

/* Focus */
border: 2px solid #222222;
outline: none;

/* Disabled */
background: #F7F7F7;
color: #B0B0B0;
border-color: #EBEBEB;

/* Error */
border: 1px solid #C13515;
```

### Search Input (搜索输入框)
```css
background: #FFFFFF;
border: 1px solid #DDDDDD;
border-radius: 32px;
padding: 14px 48px 14px 16px;
font-size: 16px;
min-height: 48px;

/* Icon */
position: absolute;
left: 16px;
color: #717171;

/* Focus */
border: 2px solid #222222;
box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
```
**示例**: "Search destinations"搜索框

### Select Field (选择框)
```css
background: #FFFFFF;
border: 1px solid #B0B0B0;
border-radius: 8px;
padding: 14px 40px 14px 16px;
font-size: 16px;
min-height: 48px;
appearance: none;

/* Arrow Icon */
position: absolute;
right: 16px;
```

## 图标

### Icon Sizes (图标尺寸)
- **Extra Small**: 12px × 12px - 内联图标
- **Small**: 16px × 16px - 标签图标、列表项图标
- **Medium**: 24px × 24px - 标准图标、导航图标
- **Large**: 32px × 32px - 功能图标、特性图标
- **Extra Large**: 48px × 48px - 特殊状态图标

### Icon Styles (图标样式)
```css
/* Line Icons (线性图标) */
stroke-width: 1.5px;
stroke: #222222;
fill: none;

/* Filled Icons (填充图标) */
fill: #222222;
stroke: none;

/* Brand Icon */
fill: #FF385C;
```

### Icon Colors (图标颜色)
- **Primary**: `#222222` - 主要图标
- **Secondary**: `#717171` - 次要图标
- **Brand**: `#FF385C` - 品牌图标、激活状态
- **White**: `#FFFFFF` - 深色背景上的图标
- **Disabled**: `#EBEBEB` - 禁用图标

## 徽章 (Badges)

### Guest Favorite Badge
```css
background: linear-gradient(to right, #D4A948, #C99A3F);
color: #FFFFFF;
font-size: 10px;
font-weight: 600;
padding: 4px 8px;
border-radius: 4px;
display: inline-flex;
align-items: center;
gap: 4px;

/* Icon */
width: 14px;
height: 14px;
```

### Superhost Badge
```css
background: #FF385C;
width: 32px;
height: 32px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
right: -8px;
bottom: -8px;
border: 3px solid #FFFFFF;

/* Checkmark Icon */
color: #FFFFFF;
font-size: 16px;
```

### NEW Badge
```css
background: #0066CC;
color: #FFFFFF;
font-size: 10px;
font-weight: 700;
padding: 2px 6px;
border-radius: 3px;
text-transform: uppercase;
letter-spacing: 0.5px;
```

### Rating Badge
```css
background: transparent;
color: #222222;
font-size: 14px;
font-weight: 600;
display: inline-flex;
align-items: center;
gap: 2px;

/* Star Icon */
fill: #222222;
width: 12px;
height: 12px;
```
**示例**: "4.96 ★"

## 分隔线 (Dividers)

### Horizontal Divider
```css
height: 1px;
background: #EBEBEB;
border: none;
margin: 24px 0;
```

### Vertical Divider
```css
width: 1px;
background: #EBEBEB;
border: none;
margin: 0 16px;
```

## 导航栏

### Bottom Tab Bar
```css
background: #FFFFFF;
height: 64px;
border-top: 1px solid #EBEBEB;
display: flex;
justify-content: space-around;
align-items: center;
position: fixed;
bottom: 0;
width: 100%;

/* Tab Item */
display: flex;
flex-direction: column;
align-items: center;
gap: 4px;

/* Active Tab */
color: #FF385C;

/* Inactive Tab */
color: #717171;

/* Icon Size */
width: 24px;
height: 24px;

/* Label */
font-size: 10px;
font-weight: 600;
```
**示例**: "Explore", "Wishlists", "Trips", "Inbox", "Profile"

### Top Navigation Bar
```css
background: #FFFFFF;
height: 56px;
padding: 0 16px;
display: flex;
align-items: center;
justify-content: space-between;
border-bottom: 1px solid #EBEBEB;

/* Title */
font-size: 18px;
font-weight: 600;
color: #222222;
```

## 列表项 (List Items)

### Standard List Item
```css
padding: 16px 0;
display: flex;
align-items: center;
gap: 12px;
border-bottom: 1px solid #EBEBEB;

/* Icon */
width: 24px;
height: 24px;
color: #222222;

/* Text */
font-size: 16px;
color: #222222;
```
**示例**: 主机个人信息列表项

### Destination List Item
```css
padding: 16px;
display: flex;
align-items: center;
gap: 16px;
border-radius: 12px;

/* Hover */
background: #F7F7F7;

/* Icon Container */
width: 48px;
height: 48px;
background: #F7F7F7;
border-radius: 8px;
display: flex;
align-items: center;
justify-content: center;

/* Title */
font-size: 16px;
font-weight: 600;
color: #222222;

/* Subtitle */
font-size: 14px;
color: #717171;
```
**示例**: "Nearby", "Pocono Mountains, PA"等目的地列表项

## 图片容器

### Listing Image
```css
width: 100%;
aspect-ratio: 1 / 1;
border-radius: 12px;
overflow: hidden;
object-fit: cover;
```

### Hero Image
```css
width: 100%;
height: 50vh;
object-fit: cover;
border-radius: 0;
```

### Avatar Image
```css
width: 64px;
height: 64px;
border-radius: 50%;
object-fit: cover;
border: 2px solid #FFFFFF;
```

### Image Gallery
```css
/* Thumbnail */
aspect-ratio: 16 / 9;
border-radius: 8px;
overflow: hidden;

/* Counter */
position: absolute;
bottom: 12px;
right: 12px;
background: rgba(34, 34, 34, 0.8);
color: #FFFFFF;
padding: 4px 8px;
border-radius: 4px;
font-size: 12px;
font-weight: 600;
```
**示例**: "1 / 27"照片计数器

---

# 间距系统

Airbnb使用基于**4px**的间距系统,保持设计的一致性和节奏感。

## 基础间距单位

```
4px   - xxxs (极小间距)
8px   - xxs  (特小间距)
12px  - xs   (小间距)
16px  - sm   (小型间距)
20px  - md   (中等间距)
24px  - lg   (大间距)
32px  - xl   (特大间距)
40px  - xxl  (超大间距)
48px  - xxxl (极大间距)
64px  - xxxxl (巨大间距)
```

## 组件内边距 (Padding)

- **Button**: 14px 24px (垂直 水平)
- **Card**: 24px (所有方向)
- **Input**: 14px 16px
- **List Item**: 16px 0
- **Modal**: 24px
- **Container**: 16px (移动端), 24px (平板), 80px (桌面)

## 组件外边距 (Margin)

- **Section Spacing**: 32px - 48px
- **Card Spacing**: 16px
- **List Item Spacing**: 0 (使用分隔线)
- **Button Spacing**: 12px (垂直堆叠)
- **Paragraph Spacing**: 16px

## 网格系统

```css
/* Container */
max-width: 1280px;
padding: 0 24px;
margin: 0 auto;

/* Grid */
display: grid;
grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
gap: 16px;

/* Mobile */
grid-template-columns: 1fr;
gap: 24px;

/* Tablet */
grid-template-columns: repeat(2, 1fr);
gap: 20px;

/* Desktop */
grid-template-columns: repeat(4, 1fr);
gap: 24px;
```

---

# 圆角系统

```
2px   - Minimal   - 徽章、标签
4px   - Small     - 小按钮、小卡片
8px   - Medium    - 标准按钮、输入框
12px  - Large     - 卡片、图片容器
16px  - XLarge    - 模态窗口、底部抽屉
24px  - XXLarge   - 大型容器
50%   - Circle    - 圆形头像、图标按钮
9999px - Pill     - 胶囊按钮、搜索框
```

---

# 阴影系统

## 卡片阴影

### Shadow XS (超小阴影)
```css
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
```
**用途**: 轻微提升、悬浮提示

### Shadow SM (小阴影)
```css
box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
```
**用途**: 卡片、图标按钮

### Shadow MD (中等阴影)
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
```
**用途**: 标准卡片、下拉菜单

### Shadow LG (大阴影)
```css
box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
```
**用途**: 悬浮卡片、Hover状态

### Shadow XL (超大阴影)
```css
box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
```
**用途**: 模态窗口、重要弹窗

## 内阴影

```css
box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.12);
```
**用途**: 按下状态、凹陷效果

---

# 动效与动画

## 过渡时间 (Transition Duration)

```
100ms - Fast      - 微小变化、颜色过渡
200ms - Normal    - 标准过渡、悬浮效果
300ms - Medium    - 展开/收起、滑动
400ms - Slow      - 页面切换、模态显示
500ms - Slower    - 复杂动画
```

## 缓动曲线 (Easing Functions)

### Ease Out (出场动画)
```css
transition-timing-function: cubic-bezier(0.2, 0, 0.38, 0.9);
```
**用途**: 元素进入、展开、淡入

### Ease In (进场动画)
```css
transition-timing-function: cubic-bezier(0.42, 0, 1, 1);
```
**用途**: 元素退出、收起、淡出

### Ease In Out (双向动画)
```css
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
```
**用途**: 位置移动、尺寸变化

### Spring (弹性动画)
```css
transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```
**用途**: 按钮点击、图标动画、有趣的交互

## 标准过渡

### 按钮
```css
transition: all 200ms cubic-bezier(0.2, 0, 0.38, 0.9);

/* Hover */
transform: scale(1.02);

/* Active */
transform: scale(0.98);
```

### 卡片
```css
transition: box-shadow 200ms cubic-bezier(0.2, 0, 0.38, 0.9),
            transform 200ms cubic-bezier(0.2, 0, 0.38, 0.9);

/* Hover */
transform: translateY(-2px);
box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
```

### 模态窗口
```css
/* 入场 */
animation: slideUp 300ms cubic-bezier(0.2, 0, 0.38, 0.9);

@keyframes slideUp {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* 出场 */
animation: slideDown 250ms cubic-bezier(0.42, 0, 1, 1);

@keyframes slideDown {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(100%);
    opacity: 0;
  }
}
```

### 页面切换
```css
/* 淡入淡出 */
transition: opacity 300ms cubic-bezier(0.4, 0, 0.2, 1);

/* 滑动切换 */
transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
```

### 心形收藏动画
```css
/* 点击收藏 */
@keyframes heartBeat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(1.3);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

animation: heartBeat 400ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### 加载动画
```css
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

animation: spin 1000ms linear infinite;
```

---

# 深色模式变体

## 色彩调整

### 背景颜色
- **Primary Background**: `#222222` (替代 #FFFFFF)
- **Secondary Background**: `#2B2B2B` (替代 #F7F7F7)
- **Tertiary Background**: `#343434` (替代 #EBEBEB)

### 文本颜色
- **Primary Text**: `#FFFFFF` (替代 #222222)
- **Secondary Text**: `#B0B0B0` (替代 #717171)
- **Tertiary Text**: `#717171` (替代 #B0B0B0)

### 品牌颜色
- **Primary**: `#FF385C` (保持不变)
- **Primary Hover**: `#FF5A78` (调亮)
- **Primary Pressed**: `#E31C5F` (保持)

### 边框颜色
- **Default Border**: `#3E3E3E` (替代 #DDDDDD)
- **Light Border**: `#2B2B2B` (替代 #EBEBEB)

### 功能性颜色
- **Success**: `#00A699` (调亮)
- **Error**: `#FF5A5F` (调亮)
- **Warning**: `#FFB400` (调亮)

## 组件调整

### 卡片
```css
background: #2B2B2B;
border: 1px solid #3E3E3E;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
```

### 按钮
```css
/* Primary - 保持品牌色 */
background: #FF385C;
color: #FFFFFF;

/* Secondary */
background: transparent;
border: 1px solid #FFFFFF;
color: #FFFFFF;
```

### 输入框
```css
background: #2B2B2B;
border: 1px solid #3E3E3E;
color: #FFFFFF;

/* Focus */
border: 2px solid #FFFFFF;
```

### 阴影
```css
/* 深色模式下阴影更深 */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
```

---

# 响应式断点

```css
/* Mobile First Approach */

/* Extra Small (移动设备) */
@media (max-width: 375px) {
  /* iPhone SE, small phones */
}

/* Small (移动设备) */
@media (min-width: 376px) and (max-width: 744px) {
  /* Standard phones */
}

/* Medium (平板) */
@media (min-width: 745px) and (max-width: 1127px) {
  /* iPads, tablets */
}

/* Large (小型桌面) */
@media (min-width: 1128px) and (max-width: 1439px) {
  /* Small desktops, laptops */
}

/* Extra Large (大型桌面) */
@media (min-width: 1440px) {
  /* Large desktops */
}
```

---

# 可访问性 (Accessibility)

## 色彩对比度

- **正文文本**: 至少 4.5:1 对比度
- **大文本 (18px+)**: 至少 3:1 对比度
- **UI组件**: 至少 3:1 对比度

## 触摸目标

- **最小尺寸**: 44px × 44px (符合iOS人机界面指南)
- **推荐尺寸**: 48px × 48px
- **间距**: 触摸目标之间至少8px间距

## 焦点状态

```css
/* 键盘焦点 */
outline: 2px solid #222222;
outline-offset: 2px;

/* 深色模式 */
outline: 2px solid #FFFFFF;
```

## 文本缩放

- 支持用户文本缩放至200%
- 使用相对单位 (rem, em)
- 避免固定高度容器

---

# 图标系统

## 图标库

Airbnb主要使用自定义线性图标库,风格简洁现代:

### 导航图标
- **Home** (房屋图标)
- **Experiences** (气球图标)
- **Services** (餐盘图标)
- **Search** (放大镜)
- **Wishlists** (心形)
- **Trips** (Airbnb logo)
- **Inbox** (消息气泡)
- **Profile** (人形)

### 功能图标
- **Heart** (收藏) - 空心/实心切换
- **Star** (评分) - 填充星形
- **Share** (分享) - 向上箭头从方框
- **Close** (关闭) - X符号
- **Back** (返回) - 左箭头
- **Check** (勾选) - 对勾
- **Filter** (筛选) - 滑块图标
- **Location** (位置) - 地图针
- **Calendar** (日历)
- **Guest** (客人) - 人形图标
- **Verified** (认证) - 带勾的圆形

### 特性图标
- **WiFi** (WiFi图标)
- **Kitchen** (厨房用品)
- **Parking** (P符号)
- **Workspace** (办公桌)
- **Pet** (爪印)
- **School** (毕业帽)
- **Music** (音符)
- **Globe** (地球仪)
- **Clock** (时钟)
- **Lightbulb** (灯泡)

---

# 交互状态

## 悬停状态 (Hover)

### 链接
```css
color: #222222;
text-decoration: underline;

/* Hover */
opacity: 0.7;
```

### 卡片
```css
/* Hover */
transform: translateY(-2px);
box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
cursor: pointer;
```

### 图标按钮
```css
/* Hover */
background: rgba(0, 0, 0, 0.05);
transform: scale(1.05);
```

## 激活状态 (Active/Pressed)

### 按钮
```css
/* Active */
transform: scale(0.98);
box-shadow: none;
```

### 列表项
```css
/* Active */
background: #F7F7F7;
```

## 禁用状态 (Disabled)

```css
opacity: 0.5;
cursor: not-allowed;
pointer-events: none;
```

## 加载状态 (Loading)

```css
/* Skeleton */
background: linear-gradient(
  90deg,
  #F7F7F7 25%,
  #EBEBEB 50%,
  #F7F7F7 75%
);
background-size: 200% 100%;
animation: shimmer 1.5s infinite;

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}
```

---

# 布局原则

## 内容优先

- **大图优先**: 房源照片占据主要视觉空间
- **清晰层次**: 使用字重、大小、颜色建立信息层次
- **留白**: 充足的空白让内容呼吸

## 网格对齐

- 使用一致的网格系统
- 保持元素垂直和水平对齐
- 基于4px基础单位

## 响应式设计

- **移动优先**: 从小屏幕开始设计
- **流式布局**: 内容自适应不同屏幕
- **图片自适应**: 使用aspect-ratio保持比例

---

# 品牌个性

## 视觉语言

- **温暖**: 粉红色调传递友好和热情
- **信任**: 清晰的层次和大量用户评价
- **归属**: "Belong anywhere"的设计哲学
- **简洁**: 去除不必要的装饰,突出内容

## 摄影风格

- **真实场景**: 展示真实的房源和体验
- **自然光**: 明亮、温暖的照明
- **生活化**: 展现居家温馨的氛围
- **多样性**: 展示不同文化和地点

## 插画风格

- **线性图标**: 简洁的线条艺术
- **金色强调**: 用于Guest Favorite等高级标记
- **一致性**: 统一的描边粗细和圆角半径

---

# 微交互

## 收藏动作

```css
/* 点击心形图标 */
1. 缩放动画 (scale 1 → 1.3 → 1)
2. 颜色变化 (outline → filled red)
3. 触觉反馈 (iOS Haptic Feedback)
持续时间: 400ms
```

## 搜索交互

```css
/* 点击搜索框 */
1. 展开为全屏搜索面板
2. 显示搜索建议
3. 淡入背景遮罩
持续时间: 300ms
```

## 图片滑动

```css
/* 房源图片轮播 */
1. 平滑水平滑动
2. 底部点状指示器
3. 右下角照片计数器更新
持续时间: 250ms
```

## 下拉刷新

```css
/* 列表下拉 */
1. 下拉距离显示加载指示器
2. 释放后显示加载动画
3. 内容更新后淡入新项目
```

---

# 总结

Airbnb的设计系统建立在**信任、归属和简洁**的核心价值观之上。通过标志性的粉红色、清晰的视觉层次、丰富的图像内容和精心设计的微交互,创造出温暖、友好且易于使用的用户体验。

**关键设计原则:**
1. **内容为王** - 让房源照片和真实评价成为焦点
2. **一致性** - 统一的颜色、间距和组件使用
3. **清晰性** - 明确的视觉层次和信息架构
4. **温暖感** - 使用品牌粉色营造友好氛围
5. **可访问性** - 确保所有用户都能轻松使用

这个设计系统为创建统一、高质量的Airbnb体验提供了完整的指导。

</project-specific-guidelines>

</guidelines>

<context>

<app-overview>

# 产品规格说明书 - AI目标规划助手 MVP

---

## 电梯演讲(Elevator Pitch)

一款AI驱动的目标规划与学习追踪工具,帮助用户将宏大目标转化为可执行的学习路径,通过每日记录和智能分析实现目标的科学达成。

---

## 问题陈述(Problem Statement)

### 核心痛点

**问题1:目标设定后缺乏科学的执行方法**
- 用户常常有明确的目标(如"学会Python"、"通过考试"、"转行设计"),但不知道如何将其拆解为可执行的步骤
- 自行规划路径容易盲目、走弯路,浪费时间和精力
- 缺乏对自身基础和可用时间的科学评估,导致计划不切实际

**问题2:学习过程中缺乏持续的正向激励和指导**
- 长期目标达成周期长(几个月到一年),过程中难以感知进步,动力逐渐衰减
- 学习内容散乱记录在多个地方(笔记本、手机备忘录、微信收藏),缺乏系统化管理
- 没有"教练"角色及时发现问题、给予鼓励和调整建议,容易半途而废

**问题3:现有工具无法满足完整需求**
- **任务管理工具**(如滴答清单、Todoist):只能管理待办事项,无法提供学习方法指导和智能分析
- **笔记工具**(如Notion、印象笔记):需要用户自行组织结构,学习曲线高,且缺乏主动反馈
- **习惯养成工具**(如Forest、种子习惯):侧重打卡提醒,对学习内容和习惯无深度分析
- **在线课程平台**:提供标准化内容但缺乏个性化路径规划和日常陪伴感

### 用户痛苦指数

- **时间损失**:用户平均在无效学习上浪费30-40%的时间
- **金钱损失**:购买课程、书籍但未完成的沉没成本,人均每年约2000-5000元
- **心理影响**:反复失败导致自我效能感降低,陷入"我不行"的负循环
- **数据支撑**:研究显示92%的新年目标在3个月内失败,核心原因是缺乏正确方法和持续激励

---

## 目标受众(Target Audience)

### 主要用户画像

**用户特征**
- **年龄范围**:18-45岁(核心覆盖25-35岁职场人群)
- **职业分布**:
  - 职场新人和技术从业者(希望快速提升技能)
  - 在职进修人群(准备考证、转行)
  - 自由职业者(需要自主学习新技能)
  - 大学生和研究生(学业和技能双重压力)

**行为特征**
- 有明确的技能提升或目标达成需求(学编程、学英语、考证、学设计、健身等)
- 尝试过多种学习方法或工具但难以坚持
- 希望看到"投入-产出"的可视化效果
- 习惯使用手机记录和管理日常事务
- 每天有碎片化时间(30分钟-3小时)可用于学习

**心理特征**
- **焦虑感**:担心被时代淘汰,急需提升竞争力
- **自律困难**:知道该做什么,但缺乏执行力
- **需要认可**:渴望有"人"或系统肯定自己的进步
- **追求效率**:希望用最少的时间达到最好的效果

### 典型用户场景

**场景1:职场技能突击**
- 张华,27岁产品经理,想在3个月内学会Python数据分析,每天只有1小时碎片时间
- 痛点:不知道从哪里开始,学习资源太多无从选择,学习效果难以评估

**场景2:考证冲刺**
- 李敏,29岁会计,需要在6个月内通过CPA考试,当前基础薄弱
- 痛点:考点繁多不知如何规划,学习进度难以把控,压力大容易放弃

**场景3:转行准备**
- 王强,32岁传统行业从业者,计划1年内转行UI设计,零基础
- 痛点:转行路径不清晰,不知道学到什么程度才能找工作,缺乏实战项目经验

**场景4:语言学习**
- 刘洋,25岁外企员工,希望半年内英语口语达到流利水平
- 痛点:自学缺乏系统性,口语练习机会少,进步缓慢看不到效果

**场景5:兴趣爱好深化**
- 陈晨,30岁自由职业者,想系统学习摄影,从入门到能接商业单
- 痛点:网络教程质量参差不齐,缺乏实践指导,不知道自己进步到什么程度

---

## 独特卖点(USP - Unique Selling Proposition)

### 三大核心差异点

**1. AI个性化路径规划(智能方法论)**
- **竞品现状**:需要用户自己拆解目标,或提供通用课程大纲
- **我们的方案**:
  - 根据用户的目标描述、预期时间、每日可用时间、当前基础四个维度,AI自动生成"里程碑 → 具体任务"的两层可执行路径
  - 路径动态调整:用户可以修改计划,AI会重新计算后续任务
  - 智能建议:当目标设定不合理时(如时间太短),AI主动提示并给出调整建议
- **用户价值**:省去自己研究"怎么学"的时间,直接获得科学可行的学习路径

**2. 多格式学习记录 + AI智能分析(持续陪伴与激励)**
- **竞品现状**:被动记录或简单打卡,缺乏对学习内容和习惯的深度分析
- **我们的方案**:
  - 支持文字、图片、语音、链接、待办事项等多种格式记录
  - AI每日/每周/里程碑达成时自动分析学习进度、时长、习惯模式
  - 提供个性化指导意见(如"建议增加实践练习比例")和鼓励(如"本周完成度超过80%用户")
- **用户价值**:持续感知进步,获得专属"AI教练"的陪伴和指导

**3. 目标规划与过程管理一体化(全链路支持)**
- **竞品现状**:要么只管理任务(无内容),要么只记录笔记(无规划)
- **我们的方案**:
  - 从"设定目标" → "生成路径" → "每日记录" → "智能总结" → "调整优化"的完整闭环
  - 目标、路径、记录、反馈在一个产品内打通,数据互相关联
- **用户价值**:告别工具割裂,一个App解决从规划到执行到复盘的所有需求

### 核心slogan

**"AI帮你规划,陪你实现"**

---

## 目标平台(Target Platforms)

### MVP阶段平台选择

- **移动端(优先级P0)**
  - iOS(最低版本:iOS 14.0)
  - Android(最低版本:Android 8.0)

- **Web端(优先级P1,V1.5加入)**
  - 响应式设计,支持桌面浏览器
  - 渐进式Web应用(PWA),可离线使用

### 技术考量

**跨平台开发**
- 采用React Native或Flutter实现iOS和Android统一代码库
- 降低开发成本,缩短上线周期

**数据同步**
- 实时云同步,确保多设备无缝切换
- 离线模式支持,联网后自动同步

**性能优化**
- 移动端优先,确保流畅体验(60fps)
- 图片、语音压缩上传,节省流量

---

## 功能列表(Features List)

### 功能类别 1:用户身份与账户管理

- [ ] **用户注册与登录**
  - [ ] 支持手机号+验证码快速注册/登录
  - [ ] 支持第三方登录(微信、Apple ID)
  - [ ] 手机号格式校验和验证码发送频率限制(60秒/次)
  - [ ] 网络异常时提示并支持重试

- [ ] **首次登录引导**
  - [ ] 通过对话式界面收集用户基本信息(昵称、使用目的)
  - [ ] 无传统多页引导,直接进入核心功能

- [ ] **账户管理**
  - [ ] 修改昵称和头像
  - [ ] 修改手机号(需验证)
  - [ ] 注销账户(二次确认,数据永久删除)

**优先级**:P0(必须有)

---

### 功能类别 2:目标创建与管理

- [ ] **对话式目标创建**
  - [ ] 问题1:"你想实现什么目标?"(自由文本输入,支持多行)
  - [ ] 问题2:"你希望多久完成?"(支持任意时间跨度:周/月/年,或自定义天数)
  - [ ] 问题3:"你每天能投入多少时间?"(选项:30分钟/1小时/2小时/3小时以上/自定义)
  - [ ] 问题4:"你当前的基础?"(选项:零基础/入门/有一定基础/较熟练)
  - [ ] 进度指示器(如"2/4"),显示当前步骤
  - [ ] 输入完成后展示目标卡片(包含目标名称、时限、每日时间、开始日期)

- [ ] **目标展示与概览**
  - [ ] 首页展示当前活跃目标(大卡片形式)
  - [ ] 目标卡片包含:目标名称、进度条、已用天数/剩余天数、下一个里程碑
  - [ ] 多个目标时支持左右滑动切换

- [ ] **目标操作**
  - [ ] 编辑目标:修改时限、每日时间、基础水平(AI重新规划路径)
  - [ ] 暂停目标:暂时停止,不影响历史数据,可随时恢复
  - [ ] 放弃目标:彻底放弃,AI询问原因并提供建议(如"是否时间不够?我可以帮你调整计划")
  - [ ] 所有操作保留历史记录,可追溯

- [ ] **目标数量限制**
  - [ ] 免费版:限制1个活跃目标
  - [ ] 付费版:不限目标数量(作为付费激励点)
  - [ ] 超出限制时引导升级

**优先级**:P0(必须有)

---

### 功能类别 3:AI路径规划

- [ ] **智能路径生成**
  - [ ] AI根据用户输入(目标、时限、时间、基础)生成两层结构:
    - **里程碑层(Milestone)**:将目标拆解为3-8个阶段性成果
      - 示例(学Python):"掌握基础语法" → "理解面向对象" → "完成数据分析项目" → "掌握常用库"
    - **任务清单层(Task List)**:每个里程碑下拆解为5-15个具体可执行任务
      - 示例:"学习变量与数据类型" → "完成30道练习题" → "理解函数定义和调用"
  - [ ] 生成时间估算:每个里程碑和任务预估所需天数
  - [ ] 自动分配到具体日期(基于每日可用时间)

- [ ] **路径展示(时间线视图)**
  - [ ] 垂直时间线布局,清晰展示里程碑和任务
  - [ ] 视觉区分:已完成(灰色+勾选图标)、进行中(高亮色)、未开始(浅灰)
  - [ ] 顶部显示整体进度条(已完成任务数/总任务数)
  - [ ] 支持展开/收起里程碑下的任务列表

- [ ] **路径调整**
  - [ ] 用户可在当前规划上调整:
    - 修改里程碑名称和时间分配
    - 删除或添加任务
    - 调整任务顺序(拖拽排序)
  - [ ] 用户可要求AI重新生成完整路径
  - [ ] AI根据调整重新计算后续任务和时间
  - [ ] 调整后显示"路径已更新"提示

- [ ] **AI智能建议**
  - [ ] 输入信息不足时,AI主动追问细节(如"你具体想学Python的哪个方向?")
  - [ ] 目标明显不合理时提示(如"1周学会机器学习可能太紧张,建议调整为3个月")
  - [ ] 用户修改路径后,AI确保不与已完成任务冲突

- [ ] **边界处理**
  - [ ] AI生成失败时提供重试按钮和人工客服入口
  - [ ] 超时提示:"路径生成中,请稍候..."(最多等待30秒)

**优先级**:P0(必须有)

---

### 功能类别 4:学习记录

- [ ] **每日日志自动创建**
  - [ ] 系统每天自动为每个活跃目标创建一条空白学习日志
  - [ ] 日志标题显示日期(如"2025年10月8日 星期二")
  - [ ] 不可以补记之前的日志(每天日志是否有内容作为学习习惯评估标准)

- [ ] **多格式内容记录**
  - [ ] **文字记录**
    - 富文本编辑器,支持标题(H1-H3)、粗体、斜体、列表、代码块
    - 实时保存(防止意外退出丢失内容)
  - [ ] **图片记录**
    - 支持拍照或从相册选择
    - 批量上传(最多9张)
    - 图片压缩上传(节省流量和存储空间)
    - 上传失败时提示并支持重试
  - [ ] **语音记录**
    - 支持实时录音(最长10分钟)
    - 自动转文字(使用科大讯飞或阿里云语音服务)
    - 保留原音频文件(可回放)
    - 转文字失败时保留原音频,提示用户稍后重试
  - [ ] **链接记录**
    - 粘贴链接后自动抓取标题和摘要(显示卡片预览)
    - 链接无法访问时仍保存地址,提示"无法获取预览"
  - [ ] **待办事项(Todo)**
    - 在记录内添加勾选框形式的待办事项
    - 支持勾选完成/取消完成
    - 待办事项可关联到具体任务

- [ ] **记录关联与标注**
  - [ ] 记录时可选择关联的里程碑或任务(下拉选择)
  - [ ] 支持手动添加"学习时长"标签(手动输入分钟数或使用内置计时器)
  - [ ] 支持添加自定义标签(如#Python #数据分析)

- [ ] **历史记录管理**
  - [ ] 按时间倒序展示所有历史记录(瀑布流布局)
  - [ ] 支持按日期筛选(选择日期范围)
  - [ ] 支持按类型筛选(文字/图片/语音/链接)
  - [ ] 支持全文搜索(搜索文字内容、标签、关联任务)
  - [ ] 点击历史记录查看详情(只读模式,不可编辑历史记录)

- [ ] **离线与同步**
  - [ ] 离线时数据本地缓存
  - [ ] 联网后自动同步到云端
  - [ ] 同步冲突处理(以最新版本为准)

- [ ] **隐私保护**
  - [ ] 学习记录完全私密,MVP版本不支持社交分享
  - [ ] 数据加密存储

**优先级**:P0(必须有)

---

### 功能类别 5:AI总结与反馈

- [ ] **每日总结(Daily Summary)**
  - [ ] **触发时机**:每晚21:00推送(用户可在设置中自定义时间)
  - [ ] **内容结构**:
    - 今日学习内容概览(提取关键词和要点)
    - 完成的里程碑/任务(如有)
    - 今日学习时长统计
    - 一句AI鼓励或建议(如"坚持得很好!明天试试增加实践练习")
  - [ ] **展示形式**:App内通知 + 首页卡片
  - [ ] **空状态处理**:当天无记录时显示"今天还没有记录哦,试试开始第一步?"

- [ ] **每周总结(Weekly Summary)**
  - [ ] **触发时机**:每周日晚21:00推送
  - [ ] **内容结构**:
    - 本周学习时长统计(柱状图,显示每天学习时长)
    - 完成进度对比计划进度(如"本周完成80%计划任务,超过预期!")
    - 学习习惯分析:
      - 记录频率(每周记录天数/7天)
      - 学习时间规律(最常学习的时间段)
      - 学习内容分布(文字/图片/语音占比)
    - 具体改进建议(如"建议增加实践练习比例" "周末学习时长较低,可以适当调整")
    - AI鼓励语(如"本周完成度超过75%用户,继续保持!")
  - [ ] **展示形式**:App内通知 + 专属总结页面(卡片式布局)

- [ ] **里程碑达成总结(Milestone Summary)**
  - [ ] **触发时机**:用户完成一个里程碑时立即推送
  - [ ] **内容结构**:
    - 里程碑名称和完成日期
    - 里程碑回顾(学习内容概览、关键成果)
    - 耗时对比计划时间(如"原计划15天,实际用了12天,提前完成!")
    - 下一阶段建议(如"接下来进入项目实战阶段,建议每天增加30分钟实践时间")
    - 庆祝动画和鼓励语(如"恭喜解锁新成就!")
  - [ ] **展示形式**:全屏庆祝页面 + 历史总结列表可查看

- [ ] **总结历史查看**
  - [ ] 在"我的"页面提供"总结历史"入口
  - [ ] 按时间倒序展示所有总结(每日/每周/里程碑)
  - [ ] 支持筛选和搜索

- [ ] **用户反馈机制**
  - [ ] 每条总结底部提供反馈按钮:👍(准确)/ 👎(不准确)
  - [ ] 用户反馈数据用于优化AI模型

- [ ] **推送管理**
  - [ ] 用户可在设置中自定义推送时间
  - [ ] 用户可选择关闭某类推送(但建议保留至少每周总结)

- [ ] **边界处理**
  - [ ] AI生成失败时,发送通用鼓励文案(预设模板)
  - [ ] 数据不足时(如刚开始使用)提示"继续记录几天,AI会给你更准确的分析"

**优先级**:P0(必须有)

---

### 功能类别 6:进度可视化(数据看板)

- [ ] **数据看板页面**
  - [ ] 入口:底部导航栏"数据"tab
  - [ ] 顶部:当前目标选择器(多个目标时可切换)

- [ ] **核心数据展示**
  - [ ] **整体进度条**
    - 显示当前目标完成百分比(已完成任务数/总任务数)
    - 进度条带动画效果
  - [ ] **累计学习天数**
    - 显示连续学习天数(基于每日是否有记录)
    - 连续天数徽章(如"已坚持15天")
  - [ ] **学习时长统计**
    - 本周学习时长(柱状图,显示每天)
    - 本月学习时长(折线图)
    - 总计学习时长(大数字展示)
  - [ ] **里程碑完成情况**
    - 饼图或进度环:已完成/进行中/未开始
    - 列表展示每个里程碑的状态和完成日期

- [ ] **数据更新**
  - [ ] 每次记录保存后实时更新数据
  - [ ] 下拉刷新重新获取最新数据

- [ ] **数据导出(付费功能)**
  - [ ] 免费版:仅查看,不支持导出
  - [ ] 付费版:支持导出为PDF或Excel
  - [ ] 导出内容包含:目标信息、路径、所有记录、统计数据

- [ ] **空状态处理**
  - [ ] 数据为空时显示占位图和引导文案(如"开始记录后,这里会显示你的学习数据")
  - [ ] 数据异常时显示"--"并提示刷新

**优先级**:P1(应该有)

---

### 功能类别 7:设置与个性化

- [ ] **推送通知设置**
  - [ ] 每日总结推送时间自定义(时间选择器)
  - [ ] 每周总结推送时间自定义
  - [ ] 里程碑达成提醒开关
  - [ ] 静默时段设置(如22:00-8:00不推送)

- [ ] **主题与外观**
  - [ ] 主题模式:浅色/深色/跟随系统
  - [ ] 字体大小调节(小/中/大)

- [ ] **语言设置**
  - [ ] 中文/英文切换(MVP优先中文)

- [ ] **账户与隐私**
  - [ ] 修改昵称和头像
  - [ ] 修改手机号(需验证)
  - [ ] 数据同步开关(多端同步)
  - [ ] 清除本地缓存
  - [ ] 注销账户(二次确认,数据永久删除)

- [ ] **订阅管理**
  - [ ] 查看订阅状态(免费版/付费版)
  - [ ] 续费入口(跳转支付页面)
  - [ ] 退订操作(跳转App Store或支付宝/微信)

- [ ] **帮助与反馈**
  - [ ] 使用帮助文档(常见问题FAQ)
  - [ ] 意见反馈入口(跳转表单或客服)
  - [ ] 版本信息和更新日志

- [ ] **关于我们**
  - [ ] 产品介绍
  - [ ] 用户协议
  - [ ] 隐私政策

**优先级**:P1(应该有)

---

### 功能类别 8:AI干预与智能提醒

- [ ] **AI主动干预场景**
  - [ ] **连续未记录提醒**
    - 用户连续3天未记录时,推送提醒:"好几天没见到你了,遇到困难了吗?"
    - 提供快速入口:继续记录/调整目标/暂停目标
  - [ ] **进度严重落后提醒**
    - 当实际进度落后计划进度30%以上时,AI主动提示:"当前进度有些落后,要不要我帮你重新调整计划?"
    - 提供选项:重新规划路径/延长时限/降低每日任务量
  - [ ] **尝试放弃目标时干预**
    - 用户点击"放弃目标"时,AI弹窗询问原因(多选:时间不够/难度太大/兴趣改变/其他)
    - 根据原因提供建议(如"时间不够"→"我可以帮你减少每日任务量")
    - 提供"暂停目标"而非直接放弃的选项
  - [ ] **达成里程碑庆祝**
    - 完成里程碑时全屏庆祝动画(烟花/彩带效果)
    - 弹窗显示"恭喜解锁成就"和下一阶段预览

- [ ] **智能提醒**
  - [ ] 每日学习提醒(用户自定义时间,如每晚19:00"今天的学习记录了吗?")
  - [ ] 任务截止提醒(某个任务预计完成日期到期时提醒)
  - [ ] 周末复盘提醒(周日提示"本周表现如何?来看看总结吧")

**优先级**:P1(应该有)

---

## UX/UI 考虑因素

### 设计原则

**1. 简洁至上(Simplicity First)**
- 每个页面只聚焦一个核心任务
- 减少不必要的视觉干扰和复杂操作
- 信息层次清晰,主次分明

**2. 渐进式披露(Progressive Disclosure)**
- 首次使用时只展示最核心功能,高级功能逐步引导
- 复杂信息默认折叠,用户主动展开
- 避免一次性加载过多内容造成认知负担

**3. 即时反馈(Instant Feedback)**
- 所有操作都有明确的视觉/触觉反馈(如按钮点击、保存成功)
- 加载状态使用骨架屏而非简单Loading圈
- 错误提示清晰且提供解决方案

**4. 情感化设计(Emotional Design)**
- 使用鼓励性文案而非冷冰冰的指令
- 重要节点(如完成里程碑)加入庆祝动画
- AI的语气友好、像朋友而非机器

**5. 无障碍设计(Accessibility)**
- 所有按钮最小44x44pt(符合Apple和Google规范)
- 文字最小14pt,重要信息使用16pt及以上
- 支持VoiceOver和TalkBack
- 色彩对比度符合WCAG 2.1 AA标准

---

### 界面1:首页(目标概览)

**页面结构**
- **顶部区域**
  - 欢迎语 + 用户昵称(如"你好,张华")
  - 右上角:设置图标(齿轮)

- **中部核心区域**
  - **目标卡片(大卡片)**
    - 目标名称(大字体,粗体)
    - 进度条(圆形或条形,显示百分比)
    - 已用天数 / 剩余天数(如"已坚持15天,还剩75天")
    - 下一个里程碑预览(如"下一步:掌握面向对象编程")
  - 多个目标时支持左右滑动切换,显示指示点

- **下部快捷入口区域**
  - 3个卡片式入口(横向排列):
    - "今日记录"(图标:笔记本)
    - "学习路径"(图标:路线图)
    - "数据看板"(图标:图表)

- **底部导航栏**
  - 4个Tab:首页 / 路径 / 记录 / 我的
  - 当前Tab高亮显示

**状态处理**
- **空状态(首次使用)**
  - 中部显示大图标 + 文案:"通过对话创建你的第一个目标"
  - 主按钮:"开始创建"(突出显示)
- **加载状态**
  - 目标卡片区域显示骨架屏
- **错误状态**
  - 显示错误提示 + "重试"按钮

**微交互设计**
- 目标卡片滑动时带平滑过渡动画
- 进度条从0到当前值有加载动画(首次进入时)
- 快捷入口卡片点击时有轻微缩放效果(按压反馈)

**视觉层次**
- 目标卡片为视觉焦点(占据50%屏幕高度,使用品牌色)
- 快捷入口为次要信息(较小卡片,浅色背景)
- 底部导航栏为固定信息(最小高度)

---

### 界面2:目标创建流程(对话式界面)

**页面结构**
- **顶部**
  - 进度指示器(如"2/4",显示当前第几步)
  - 左上角:返回按钮(可返回上一步或退出)

- **中部**
  - **问题文案区域**
    - 问题标题(大字体,如"你想实现什么目标?")
    - 辅助说明(小字体,灰色,如"可以是学习、考证、转行等任何目标")
  - **输入/选择区域**
    - 文本输入框(多行输入,支持300字以内)
    - 或选项按钮组(如时间选择、基础水平选择)

- **底部**
  - 主按钮:"下一步"(填写完成后高亮,否则置灰禁用)

**状态处理**
- **默认状态**
  - 输入框为空,"下一步"按钮置灰
- **填写中状态**
  - 输入框聚焦时,底部按钮上移(避免被键盘遮挡)
  - 输入内容后,"下一步"按钮高亮可点击
- **验证失败状态**
  - 输入框显示红色边框
  - 下方显示错误提示(如"目标描述不能为空")
- **AI生成中状态**
  - 最后一步点击"完成"后,显示全屏加载动画
  - 文案:"AI正在为你规划路径,请稍候..."
  - 显示进度指示器(转圈动画)

**微交互设计**
- 问题切换时有页面滑动动画(从右向左)
- 选项按钮点击时有选中动画(边框高亮 + 背景变色)
- 输入框聚焦时有边框颜色渐变动画
- 完成所有步骤后,"完成"按钮变为品牌色并带呼吸动画

**渐进式呈现**
- 一次只展示一个问题,避免信息过载
- 问题顺序:从简单到复杂(目标 → 时间 → 每日时间 → 基础)
- 前一个问题回答后才能进入下一个

**文案设计**
- 使用友好、鼓励性语言(如"别担心,我会帮你规划合理的路径")
- 避免专业术语和冷冰冰的指令

---

### 界面3:学习路径时间线

**页面结构**
- **顶部区域**
  - 目标名称(标题)
  - 整体进度条(显示已完成任务数/总任务数和百分比)
  - 右上角:编辑按钮(铅笔图标)

- **中部时间线区域**
  - **垂直时间线**
    - 左侧:时间线轴(带节点)
    - 右侧:里程碑卡片 + 任务列表
  - **里程碑卡片**
    - 里程碑名称(粗体)
    - 预计完成日期(如"预计10月15日完成")
    - 完成状态图标(待开始/进行中/已完成)
    - 展开/收起箭头(点击展开任务列表)
  - **任务列表(里程碑下方)**
    - 任务名称(可勾选checkbox)
    - 任务预计天数(如"2天")
    - 任务描述(折叠,点击展开)

- **底部**
  - 悬浮按钮:"重新规划路径"(次要操作)

**状态处理**
- **已完成里程碑/任务**
  - 灰色显示(降低视觉权重)
  - 勾选图标(绿色)
  - 时间线节点为实心圆点
- **进行中里程碑/任务**
  - 高亮色显示(品牌色)
  - 时间线节点为空心圆圈 + 呼吸动画
  - 卡片背景为浅色品牌色
- **未开始里程碑/任务**
  - 浅灰色显示
  - 时间线节点为小圆点
  - 默认收起任务列表
- **编辑模式**
  - 进入编辑模式后,里程碑和任务卡片右侧显示拖拽手柄
  - 可拖拽调整顺序
  - 可点击删除按钮(垃圾桶图标)
  - 可点击添加按钮(加号图标)

**微交互设计**
- 点击里程碑卡片展开/收起任务列表,带滑动动画
- 完成任务时勾选checkbox,带勾选动画 + 震动反馈
- 时间线滚动时,当前进行中的里程碑自动吸附到顶部
- 编辑模式下拖拽卡片时有阴影和位移效果

**渐进式呈现**
- 默认展开第一个进行中的里程碑,其他里程碑收起
- 用户主动点击才展开其他里程碑的任务
- 长列表支持懒加载(滚动到底部才加载更多)

**视觉层次**
- 进行中的里程碑为视觉焦点(最高对比度和饱和度)
- 已完成降低权重,未开始进一步降低
- 时间线轴作为视觉引导线(贯穿整个页面)

---

### 界面4:学习记录页

**页面结构**
- **顶部区域**
  - 日期显示(大字体,如"2025年10月8日 星期二")
  - 提示文案(小字体,如"今天的学习记录")
  - 右上角:关闭按钮(X)

- **中部编辑器区域**
  - **工具栏**
    - 横向排列图标按钮:文字(Aa) / 图片(相机) / 语音(麦克风) / 链接(链接) / 待办(勾选框)
    - 当前选中工具高亮显示
  - **内容编辑区**
    - 文字输入:多行文本框,支持富文本格式(出现格式工具栏:加粗/斜体/列表/代码块)
    - 图片:缩略图网格展示,点击可预览或删除
    - 语音:录音界面(波形动画)+ 转文字结果展示
    - 链接:卡片预览(显示标题和摘要)
    - 待办:勾选框列表,可添加多项

- **底部区域**
  - 关联任务选择器(下拉选择:"关联到哪个任务?")
  - 学习时长输入(手动输入或计时器)
  - 主按钮:"保存"(填写内容后高亮)

**状态处理**
- **空状态(刚进入)**
  - 编辑区显示占位文字:"记录今天的学习内容..."
  - 工具栏所有按钮可点击
  - "保存"按钮置灰
- **填写中状态**
  - 用户输入内容后,"保存"按钮高亮
  - 实时保存草稿(防止意外退出丢失)
- **保存成功状态**
  - 显示Toast提示:"保存成功"
  - 勾选图标 + 震动反馈
  - 自动返回首页或记录列表
- **上传中状态**
  - 图片/语音上传时显示进度条
  - 文案:"上传中...50%"
- **上传失败状态**
  - 显示红色错误提示:"上传失败,点击重试"
  - 提供重试按钮

**微交互设计**
- 工具栏按钮点击时有选中动画(图标放大 + 颜色变化)
- 录音时麦克风图标带呼吸动画,波形实时变化
- 图片上传完成后缩略图带淡入动画
- 保存成功后有勾选图标从底部弹出动画
- 输入框聚焦时边框颜色渐变

**渐进式呈现**
- 工具栏默认显示核心工具(文字/图片/语音)
- 更多工具(如链接/待办)点击"更多"按钮展开
- 富文本格式工具栏在选中文字后才出现(浮动工具栏)

**视觉层次**
- 工具栏为固定导航(始终可见)
- 内容编辑区为主要工作区(占据80%高度)
- 底部保存按钮为主要操作(最大最明显)

---

### 界面5:AI总结报告页

**页面结构**
- **顶部区域**
  - 标题(大字体,如"本周学习总结" "恭喜达成里程碑!")
  - 副标题(如"2025年10月1日 - 10月7日")
  - 右上角:关闭按钮(X)

- **中部卡片区域(垂直滚动)**
  - **卡片1:关键数据**
    - 大数字展示(如"本周学习12小时")
    - 图标配合(如时钟图标)
    - 对比数据(如"比上周多2小时")
  - **卡片2:进度对比**
    - 环形进度图(计划 vs 实际)
    - 文案说明(如"本周完成80%计划任务")
    - 色彩区分(完成用绿色,未完成用灰色)
  - **卡片3:学习习惯分析**
    - 记录频率(如"本周记录5天")
    - 学习时间规律(柱状图,显示每天学习时段)
    - 内容分布(饼图,文字/图片/语音占比)
  - **卡片4:AI建议与鼓励**
    - AI头像 + 对话气泡
    - 建议文案(如"建议增加实践练习比例")
    - 鼓励文案(如"本周完成度超过75%用户,继续保持!")

- **底部区域**
  - 反馈按钮:👍 准确 / 👎 不准确
  - 主按钮:"继续努力"(返回首页)

**状态处理**
- **加载状态**
  - 卡片区域显示骨架屏
  - 文案:"AI正在分析你的学习数据..."
- **生成成功状态**
  - 卡片依次淡入(带延迟动画,从上到下)
  - 数据图表带加载动画(进度条从0到当前值)
- **生成失败状态**
  - 显示错误提示 + 重试按钮
  - 降级方案:显示预设鼓励文案(通用模板)

**微交互设计**
- 卡片进入时带淡入 + 向上移动动画(视差效果)
- 数据图表(环形图、柱状图、饼图)带加载动画
- 点击"查看详情"展开折叠内容,带滑动动画
- 反馈按钮点击后变色 + 显示"感谢反馈"提示

**渐进式呈现**
- 默认只显示关键数据和进度对比
- 详细分析(如学习时间规律)折叠,点击"查看详情"展开
- 避免一次性展示过多信息造成信息过载

**视觉层次**
- 关键数据卡片为视觉焦点(大数字 + 鲜艳颜色)
- AI建议卡片次之(对话气泡形式,友好感)
- 详细分析图表为辅助信息(灰色背景,较小字体)

**情感化设计**
- 里程碑达成时显示全屏庆祝动画(烟花/彩带)
- AI头像使用友好可爱的卡通形象
- 文案使用第一人称(如"我发现你..."),增强陪伴感
- 鼓励文案多样化(避免重复,根据数据动态生成)

---

### 界面6:数据看板

**页面结构**
- **顶部区域**
  - 页面标题:"学习数据"
  - 目标选择器(多个目标时显示下拉选择)

- **中部数据区域(垂直滚动)**
  - **模块1:整体进度**
    - 大圆形进度环(中心显示百分比)
    - 下方文案:"已完成15/50个任务"
  - **模块2:累计学习天数**
    - 大数字 + 图标(如"已坚持30天")
    - 连续天数徽章(如火焰图标)
  - **模块3:学习时长统计**
    - Tab切换:本周 / 本月 / 总计
    - 本周:柱状图(显示每天学习时长)
    - 本月:折线图(显示趋势)
    - 总计:大数字(如"总计60小时")
  - **模块4:里程碑完成情况**
    - 饼图或进度环:已完成 / 进行中 / 未开始
    - 列表展示每个里程碑的状态和完成日期

- **底部区域**
  - 数据导出按钮(付费功能,免费版置灰并提示"升级解锁")

**状态处理**
- **数据加载中**
  - 每个模块显示骨架屏
- **数据加载成功**
  - 图表带加载动画(进度从0到当前值)
  - 数据数字带计数动画(从0递增到实际值)
- **空状态**
  - 显示占位图 + 文案:"开始记录后,这里会显示你的学习数据"
  - 主按钮:"去记录"
- **数据异常**
  - 显示"--" + 刷新按钮

**微交互设计**
- 目标选择器切换时,数据区域带淡出淡入动画
- 图表加载时带擦除动画(柱状图从底部向上,折线图从左到右)
- 下拉刷新时显示刷新动画(转圈)
- Tab切换时内容带滑动动画

**视觉层次**
- 整体进度为视觉焦点(最大圆形进度环)
- 学习时长统计次之(占据较大空间)
- 其他数据为辅助信息(较小模块)

---

### 界面7:设置页面

**页面结构**
- **顶部区域**
  - 用户头像 + 昵称
  - 订阅状态标签(如"免费版" "高级会员")

- **中部设置区域(分组列表)**
  - **账户设置**
    - 修改昵称
    - 修改头像
    - 修改手机号
  - **通知设置**
    - 每日总结推送时间
    - 每周总结推送时间
    - 里程碑达成提醒
    - 学习提醒
  - **外观设置**
    - 主题模式(浅色/深色/跟随系统)
    - 字体大小
  - **隐私与数据**
    - 数据同步开关
    - 清除本地缓存
    - 注销账户
  - **其他**
    - 帮助与反馈
    - 关于我们
    - 版本信息

- **底部区域**
  - 退出登录按钮(次要操作)

**状态处理**
- **默认状态**
  - 显示当前设置值(如推送时间"21:00")
- **编辑状态**
  - 点击某项设置后弹出编辑器(如时间选择器、文本输入框)
- **保存成功状态**
  - 显示Toast提示:"保存成功"
- **危险操作确认**
  - 注销账户、清除缓存等操作弹出二次确认弹窗
  - 文案:"此操作不可恢复,确定继续吗?"

**微交互设计**
- 列表项点击时有高亮反馈
- 开关切换时有滑动动画
- 弹窗从底部向上滑出(Bottom Sheet)
- 危险操作按钮用红色(如"注销账户")

**视觉层次**
- 用户头像区域为视觉焦点(居中 + 较大尺寸)
- 设置分组用分割线和灰色背景区分
- 危险操作(如注销账户)用红色文字突出

---

### 界面8:付费升级页面

**页面结构**
- **顶部区域**
  - 标题:"解锁更多功能"
  - 副标题:"升级至高级会员"

- **中部对比区域**
  - **免费版 vs 付费版对比表**
    - 表格形式,清晰列出功能差异
    - 免费版功能:灰色勾选
    - 付费版独享功能:品牌色勾选 + "Pro"标签
  - **功能亮点卡片**
    - 3-4个核心付费功能卡片(图标 + 标题 + 简短描述)
    - 如"无限目标" "AI深度分析" "数据导出"

- **底部定价区域**
  - **价格选项卡**
    - 月度订阅:¥29.9/月
    - 季度订阅:¥79.9/季(标注"节省11%")
    - 年度订阅:¥299/年(标注"节省17%",推荐标签)
  - 主按钮:"立即订阅"(大按钮,品牌色)
  - 辅助文案:"7天免费试用,随时可取消"

**状态处理**
- **默认状态**
  - 推荐年度订阅(标注"最划算"标签)
- **选中状态**
  - 点击某个价格选项后,该卡片边框高亮
- **支付中状态**
  - "立即订阅"按钮显示加载动画
  - 文案:"处理中..."
- **支付成功状态**
  - 全屏庆祝动画 + 文案:"订阅成功!"
  - 自动跳转回首页

**微交互设计**
- 功能对比表滚动时,当前行高亮(吸顶效果)
- 价格选项卡点击时带缩放动画
- "立即订阅"按钮带呼吸动画(吸引注意力)
- 支付成功后烟花庆祝动画

**视觉层次**
- 功能对比表为主要信息(占据50%高度)
- 价格选项为次要信息(但用高对比度突出)
- "立即订阅"按钮为唯一主按钮(最大最明显)

---

## 成功衡量指标

### 北极星指标
**用户完成第一个里程碑的比例(First Milestone Completion Rate)**
- MVP阶段目标: > 40%

### 关键指标

**增长指标**
- 注册用户数(月增长率 > 20%)
- DAU / MAU(> 30%)

**参与度指标**
- 日均学习记录次数(> 0.6次/用户/天)
- 平均使用天数(> 20天)
- 周活跃率(> 50%)

**留存指标**
- 次日留存率(> 40%)
- 7日留存率(> 25%)
- 月留存率(> 15%)

**变现指标**
- 付费转化率(> 8%)
- ARPU(每用户平均收入,> ¥30)

**体验指标**
- NPS(净推荐值,> 40)
- AI路径质量评分(> 4/5分)

</app-overview>

<task>
- 遵循上面的设计原则以确保设计的准确性
- 为 PRD 中的每个模块设计多个页面级别的解决方案,模块应该纵向排列,方案应该横向排列,确保排版准确
- 如果有移动端的页面设计 3 个解决方案
- 如有有 web 端页面设计 2 个解决方案
- 最终所有效果汇聚到一个页面上展示,但是每个模块需要做成单独的组件
</task>

<output>
Place your output in an index.html file and make sure it's hooked in properly to App.js
</output>
</context>
