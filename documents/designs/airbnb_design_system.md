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

# 组件库使用示例

## 房源卡片完整示例

```jsx
<ListingCard>
  <ImageContainer>
    <Image src="listing.jpg" />
    <IconButton position="top-right">
      <HeartIcon />
    </IconButton>
    <Badge position="top-left">Guest favorite</Badge>
    <Counter position="bottom-right">1 / 27</Counter>
  </ImageContainer>

  <CardContent>
    <Title>Apartment in Center City</Title>
    <Subtitle>Room in New York, United States</Subtitle>
    <Rating>
      <Star /> 4.97
    </Rating>
    <Price>
      <Amount>$228</Amount> for 2 nights
    </Price>
  </CardContent>
</ListingCard>
```

## 主按钮完整示例

```jsx
<PrimaryButton
  size="large"
  fullWidth
  onClick={handleSearch}
  icon={<SearchIcon />}
>
  Search
</PrimaryButton>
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
