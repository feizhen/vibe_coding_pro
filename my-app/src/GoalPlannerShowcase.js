import React from 'react';
import {
  Home, Target, TrendingUp, BookOpen, BarChart3, Settings,
  ChevronRight, Check, Circle, Clock, Calendar, Plus,
  Award, Flame, Camera, Mic, Link as LinkIcon, CheckSquare,
  Play, Edit3, X, ArrowLeft, ChevronDown, Star, Heart,
  Bell, User, Share2, TrendingDown, Activity, Zap
} from 'lucide-react';

// iPhone 设备框架组件
const IPhoneFrame = ({ children, title }) => (
  <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl" style={{ width: '375px', height: '812px' }}>
    {/* 刘海 */}
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-20"></div>

    {/* 屏幕内容 */}
    <div className="relative bg-white rounded-[2.5rem] overflow-hidden h-full">
      {/* 标题标签 */}
      {title && (
        <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded z-10">
          {title}
        </div>
      )}
      {children}
    </div>

    {/* Home 指示器 */}
    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-700 rounded-full"></div>
  </div>
);

// ==================== 首页设计方案 ====================

// 首页方案 1: 卡片式进度展示
const HomeDesign1 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部栏 */}
    <div className="px-6 pt-16 pb-4">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">你好,</p>
          <h1 className="text-2xl font-bold text-gray-900">张华</h1>
        </div>
        <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>

    {/* 目标卡片 */}
    <div className="flex-1 px-6 overflow-y-auto">
      <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-3xl p-6 mb-6 shadow-lg">
        <div className="flex items-center mb-4">
          <Target className="w-6 h-6 text-white mr-2" />
          <h2 className="text-xl font-bold text-white">学会 Python 数据分析</h2>
        </div>

        {/* 进度环 */}
        <div className="flex items-center justify-between mb-6">
          <div className="relative w-28 h-28">
            <svg className="transform -rotate-90 w-28 h-28">
              <circle cx="56" cy="56" r="52" stroke="white" strokeOpacity="0.3" strokeWidth="8" fill="none" />
              <circle cx="56" cy="56" r="52" stroke="white" strokeWidth="8" fill="none"
                strokeDasharray="326.73" strokeDashoffset="196" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold text-white">40%</span>
            </div>
          </div>

          <div className="flex-1 ml-6">
            <div className="flex items-center mb-2">
              <Clock className="w-4 h-4 text-white mr-2" />
              <span className="text-white text-sm">已坚持 15 天</span>
            </div>
            <div className="flex items-center mb-2">
              <Calendar className="w-4 h-4 text-white mr-2" />
              <span className="text-white text-sm">还剩 75 天</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="w-4 h-4 text-white mr-2" />
              <span className="text-white text-sm">按计划进行</span>
            </div>
          </div>
        </div>

        <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
          <p className="text-white text-sm mb-1">下一步</p>
          <p className="text-white font-semibold">掌握面向对象编程</p>
        </div>
      </div>

      {/* 快捷入口 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <button className="bg-gray-50 rounded-2xl p-4 flex flex-col items-center justify-center hover:bg-gray-100 transition-colors">
          <BookOpen className="w-6 h-6 text-pink-500 mb-2" />
          <span className="text-xs text-gray-700 font-medium">今日记录</span>
        </button>
        <button className="bg-gray-50 rounded-2xl p-4 flex flex-col items-center justify-center hover:bg-gray-100 transition-colors">
          <TrendingUp className="w-6 h-6 text-pink-500 mb-2" />
          <span className="text-xs text-gray-700 font-medium">学习路径</span>
        </button>
        <button className="bg-gray-50 rounded-2xl p-4 flex flex-col items-center justify-center hover:bg-gray-100 transition-colors">
          <BarChart3 className="w-6 h-6 text-pink-500 mb-2" />
          <span className="text-xs text-gray-700 font-medium">数据看板</span>
        </button>
      </div>
    </div>

    {/* 底部导航 */}
    <div className="border-t border-gray-200 px-6 py-3 bg-white">
      <div className="flex justify-around items-center">
        <div className="flex flex-col items-center">
          <Home className="w-6 h-6 text-pink-500" />
          <span className="text-xs text-pink-500 font-semibold mt-1">首页</span>
        </div>
        <div className="flex flex-col items-center">
          <TrendingUp className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">路径</span>
        </div>
        <div className="flex flex-col items-center">
          <BookOpen className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">记录</span>
        </div>
        <div className="flex flex-col items-center">
          <User className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">我的</span>
        </div>
      </div>
    </div>
  </div>
);

// 首页方案 2: 简约条形进度
const HomeDesign2 = () => (
  <div className="h-full bg-gray-50 flex flex-col">
    {/* 顶部栏 */}
    <div className="bg-white px-6 pt-16 pb-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">你好, 张华 👋</h1>
        <Settings className="w-6 h-6 text-gray-600" />
      </div>
    </div>

    {/* 目标卡片 */}
    <div className="flex-1 px-6 pt-6 overflow-y-auto">
      <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm border border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <div className="w-2 h-2 bg-pink-500 rounded-full mr-2"></div>
              <span className="text-xs text-gray-500 uppercase tracking-wide">当前目标</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">学会 Python 数据分析</h2>
            <p className="text-sm text-gray-500">3个月计划 · 每天1小时</p>
          </div>
          <button className="text-pink-500">
            <Edit3 className="w-5 h-5" />
          </button>
        </div>

        {/* 条形进度 */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-900">40% 完成</span>
            <span className="text-xs text-gray-500">20/50 任务</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-pink-500 to-pink-600 rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Flame className="w-4 h-4 text-orange-500 mr-1" />
              <span className="text-lg font-bold text-gray-900">15</span>
            </div>
            <span className="text-xs text-gray-500">连续天数</span>
          </div>
          <div className="text-center border-x border-gray-100">
            <div className="flex items-center justify-center mb-1">
              <Clock className="w-4 h-4 text-blue-500 mr-1" />
              <span className="text-lg font-bold text-gray-900">75</span>
            </div>
            <span className="text-xs text-gray-500">剩余天数</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Award className="w-4 h-4 text-yellow-500 mr-1" />
              <span className="text-lg font-bold text-gray-900">2</span>
            </div>
            <span className="text-xs text-gray-500">里程碑</span>
          </div>
        </div>
      </div>

      {/* 下一个里程碑 */}
      <div className="bg-pink-50 rounded-2xl p-4 mb-4 border border-pink-100">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mr-3">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-pink-600 font-medium mb-1">下一个里程碑</p>
            <p className="text-sm font-semibold text-gray-900">掌握面向对象编程</p>
          </div>
          <ChevronRight className="w-5 h-5 text-pink-500" />
        </div>
      </div>

      {/* 快捷操作 */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button className="bg-white rounded-xl p-4 flex items-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <BookOpen className="w-5 h-5 text-pink-500 mr-3" />
          <span className="text-sm font-medium text-gray-900">今日记录</span>
        </button>
        <button className="bg-white rounded-xl p-4 flex items-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <BarChart3 className="w-5 h-5 text-pink-500 mr-3" />
          <span className="text-sm font-medium text-gray-900">数据看板</span>
        </button>
      </div>
    </div>

    {/* 底部导航 */}
    <div className="bg-white border-t border-gray-200 px-6 py-3">
      <div className="flex justify-around items-center">
        <div className="flex flex-col items-center">
          <Home className="w-6 h-6 text-pink-500" />
          <span className="text-xs text-pink-500 font-semibold mt-1">首页</span>
        </div>
        <div className="flex flex-col items-center">
          <TrendingUp className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">路径</span>
        </div>
        <div className="flex flex-col items-center">
          <BookOpen className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">记录</span>
        </div>
        <div className="flex flex-col items-center">
          <User className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">我的</span>
        </div>
      </div>
    </div>
  </div>
);

// 首页方案 3: 活动流式设计
const HomeDesign3 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部栏 */}
    <div className="px-6 pt-16 pb-4 bg-gradient-to-b from-pink-50 to-white">
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-sm text-gray-500">Welcome back</p>
          <h1 className="text-2xl font-bold text-gray-900">张华</h1>
        </div>
        <div className="flex space-x-2">
          <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* 进度摘要 */}
      <div className="bg-white rounded-2xl p-4 shadow-md mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-900">学会 Python 数据分析</h3>
          <span className="text-2xl font-bold text-pink-500">40%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full mb-3">
          <div className="h-full bg-pink-500 rounded-full" style={{ width: '40%' }}></div>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>第 15 天</span>
          <span>还剩 75 天</span>
        </div>
      </div>
    </div>

    {/* 活动流 */}
    <div className="flex-1 px-6 overflow-y-auto pb-20">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">今日活动</h3>

      {/* 今日任务 */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3">
        <div className="flex items-start">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3 flex-shrink-0">
            <CheckSquare className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">完成 3 个练习任务</p>
            <p className="text-sm text-gray-500 mb-2">理解函数定义和调用</p>
            <button className="text-sm text-pink-500 font-medium">开始学习 →</button>
          </div>
        </div>
      </div>

      {/* 学习记录提醒 */}
      <div className="bg-pink-50 rounded-xl p-4 border border-pink-100 mb-3">
        <div className="flex items-start">
          <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center mr-3 flex-shrink-0">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">今日还未记录</p>
            <p className="text-sm text-gray-600 mb-2">记录你今天的学习内容</p>
            <button className="bg-pink-500 text-white text-sm px-4 py-2 rounded-lg font-medium">
              添加记录
            </button>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 mt-6">本周进展</h3>

      {/* 里程碑进展 */}
      <div className="bg-green-50 rounded-xl p-4 border border-green-100 mb-3">
        <div className="flex items-center mb-2">
          <Award className="w-5 h-5 text-green-600 mr-2" />
          <span className="text-sm font-semibold text-green-900">完成里程碑!</span>
        </div>
        <p className="text-sm text-gray-700">掌握基础语法</p>
        <p className="text-xs text-gray-500 mt-1">2天前</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <Flame className="w-6 h-6 text-orange-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">15</p>
          <p className="text-xs text-gray-500">连续学习</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <Clock className="w-6 h-6 text-blue-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">12h</p>
          <p className="text-xs text-gray-500">本周时长</p>
        </div>
      </div>
    </div>

    {/* 底部导航 */}
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
      <div className="flex justify-around items-center">
        <div className="flex flex-col items-center">
          <Home className="w-6 h-6 text-pink-500" />
          <span className="text-xs text-pink-500 font-semibold mt-1">首页</span>
        </div>
        <div className="flex flex-col items-center">
          <TrendingUp className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">路径</span>
        </div>
        <div className="flex flex-col items-center">
          <BookOpen className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">记录</span>
        </div>
        <div className="flex flex-col items-center">
          <User className="w-6 h-6 text-gray-400" />
          <span className="text-xs text-gray-400 mt-1">我的</span>
        </div>
      </div>
    </div>
  </div>
);

// ==================== 目标创建流程设计方案 ====================

// 目标创建方案 1: 渐进式对话
const GoalCreationDesign1 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-4">
      <div className="flex items-center justify-between mb-4">
        <button className="text-gray-600">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm text-gray-500">2 / 4</span>
      </div>
      <div className="h-1 bg-gray-100 rounded-full mb-6">
        <div className="h-full bg-pink-500 rounded-full transition-all duration-300" style={{ width: '50%' }}></div>
      </div>
    </div>

    {/* 问题区域 */}
    <div className="flex-1 px-6 overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">你希望多久完成?</h1>
        <p className="text-gray-500">选择一个适合你的时间跨度</p>
      </div>

      {/* 选项 */}
      <div className="space-y-3">
        <button className="w-full bg-white border-2 border-gray-200 rounded-2xl p-4 text-left hover:border-pink-500 hover:bg-pink-50 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-900">1 个月</p>
              <p className="text-sm text-gray-500">快速突破</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-pink-50 border-2 border-pink-500 rounded-2xl p-4 text-left">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-900">3 个月</p>
              <p className="text-sm text-pink-600">推荐选项</p>
            </div>
            <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
              <Check className="w-4 h-4 text-white" />
            </div>
          </div>
        </button>

        <button className="w-full bg-white border-2 border-gray-200 rounded-2xl p-4 text-left hover:border-pink-500 hover:bg-pink-50 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-900">6 个月</p>
              <p className="text-sm text-gray-500">稳步前进</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>
      </div>
    </div>

    {/* 底部按钮 */}
    <div className="px-6 pb-8">
      <button className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-pink-200">
        下一步
      </button>
    </div>
  </div>
);

// 目标创建方案 2: 卡片式输入
const GoalCreationDesign2 = () => (
  <div className="h-full bg-gradient-to-b from-pink-50 to-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-4">
      <button className="text-gray-600 mb-4">
        <ArrowLeft className="w-6 h-6" />
      </button>
      <div className="flex space-x-2 mb-6">
        <div className="w-16 h-1 bg-pink-500 rounded-full"></div>
        <div className="w-16 h-1 bg-pink-300 rounded-full"></div>
        <div className="w-16 h-1 bg-gray-200 rounded-full"></div>
        <div className="w-16 h-1 bg-gray-200 rounded-full"></div>
      </div>
    </div>

    {/* 内容区域 */}
    <div className="flex-1 px-6 overflow-y-auto">
      <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
        <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center mb-4">
          <Target className="w-6 h-6 text-pink-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">你想实现什么目标?</h2>
        <p className="text-gray-500 text-sm mb-6">可以是学习、考证、转行等任何目标</p>

        <textarea
          placeholder="例如: 学会 Python 数据分析..."
          className="w-full h-32 border-2 border-gray-200 rounded-2xl p-4 text-gray-900 placeholder-gray-400 focus:border-pink-500 focus:outline-none resize-none"
        />
      </div>

      {/* AI 提示 */}
      <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
        <div className="flex items-start">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900 mb-1">小贴士</p>
            <p className="text-xs text-gray-600">目标越具体，AI 生成的路径越准确</p>
          </div>
        </div>
      </div>
    </div>

    {/* 底部 */}
    <div className="px-6 pb-8">
      <button className="w-full bg-gray-200 text-gray-400 font-semibold py-4 rounded-2xl">
        继续
      </button>
    </div>
  </div>
);

// 目标创建方案 3: 简约分步
const GoalCreationDesign3 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部 */}
    <div className="border-b border-gray-100 px-6 pt-16 pb-4">
      <div className="flex items-center justify-between">
        <ArrowLeft className="w-6 h-6 text-gray-600" />
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        </div>
        <button className="text-pink-500 text-sm font-medium">跳过</button>
      </div>
    </div>

    {/* 内容 */}
    <div className="flex-1 px-6 py-8 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">你每天能投入多少时间?</h1>
      <p className="text-gray-500 mb-8">这将帮助 AI 制定更合理的学习计划</p>

      <div className="space-y-3">
        <button className="w-full border-2 border-pink-500 bg-pink-50 rounded-xl p-4 text-left">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center mr-4">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">1 小时</p>
              <p className="text-sm text-pink-600">适中投入 · 推荐</p>
            </div>
            <Check className="w-5 h-5 text-pink-500" />
          </div>
        </button>

        <button className="w-full border-2 border-gray-200 rounded-xl p-4 hover:border-pink-500 hover:bg-pink-50 transition-all text-left">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
              <Clock className="w-6 h-6 text-gray-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">2 小时</p>
              <p className="text-sm text-gray-500">中度投入</p>
            </div>
          </div>
        </button>
      </div>
    </div>

    {/* 底部 */}
    <div className="border-t border-gray-100 px-6 py-4">
      <button className="w-full bg-pink-500 text-white font-semibold py-4 rounded-xl">
        继续
      </button>
    </div>
  </div>
);

// ==================== 学习路径时间线设计方案 ====================

// 路径方案 1: 垂直时间线
const PathDesign1 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-4 border-b border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-900">学习路径</h1>
        <button className="text-pink-500">
          <Edit3 className="w-5 h-5" />
        </button>
      </div>
      <div className="h-2 bg-gray-100 rounded-full mt-3">
        <div className="h-full bg-pink-500 rounded-full" style={{ width: '40%' }}></div>
      </div>
    </div>

    {/* 时间线 */}
    <div className="flex-1 overflow-y-auto px-6 py-6">
      {/* 已完成的里程碑 */}
      <div className="relative pl-8 pb-8">
        <div className="absolute left-0 top-2 w-4 h-4 bg-green-500 rounded-full border-4 border-white ring-4 ring-green-100"></div>
        <div className="absolute left-2 top-6 w-0.5 h-full bg-gray-200"></div>

        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-green-600 font-semibold uppercase">已完成</span>
            <Check className="w-4 h-4 text-green-500" />
          </div>
          <h3 className="font-bold text-gray-900 mb-1">掌握基础语法</h3>
          <p className="text-sm text-gray-500">完成于 2天前</p>
        </div>
      </div>

      {/* 进行中的里程碑 */}
      <div className="relative pl-8">
        <div className="absolute left-0 top-2 w-4 h-4 bg-pink-500 rounded-full border-4 border-white ring-4 ring-pink-100 animate-pulse"></div>

        <div className="bg-pink-50 rounded-2xl p-4 border-2 border-pink-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-pink-600 font-semibold uppercase">进行中</span>
            <span className="text-xs text-pink-600">预计 10月15日</span>
          </div>
          <h3 className="font-bold text-gray-900 mb-1">理解面向对象</h3>
          <p className="text-sm text-gray-600 mb-3">还需 12 天</p>

          <button className="w-full bg-pink-500 text-white text-sm font-semibold py-2 rounded-xl">
            继续学习
          </button>
        </div>
      </div>
    </div>

    {/* 底部导航 */}
    <div className="border-t border-gray-200 px-6 py-3 bg-white">
      <div className="flex justify-around items-center">
        <Home className="w-6 h-6 text-gray-400" />
        <TrendingUp className="w-6 h-6 text-pink-500" />
        <BookOpen className="w-6 h-6 text-gray-400" />
        <User className="w-6 h-6 text-gray-400" />
      </div>
    </div>
  </div>
);

// 路径方案 2: 卡片式展开
const PathDesign2 = () => (
  <div className="h-full bg-gray-50 flex flex-col">
    {/* 顶部 */}
    <div className="bg-white px-6 pt-16 pb-4 shadow-sm">
      <h1 className="text-xl font-bold text-gray-900 mb-2">学习路径</h1>
      <div className="h-2 bg-gray-100 rounded-full">
        <div className="h-full bg-pink-500 rounded-full" style={{ width: '40%' }}></div>
      </div>
    </div>

    {/* 里程碑列表 */}
    <div className="flex-1 overflow-y-auto p-4">
      {/* 里程碑 1 - 已完成 */}
      <div className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
        <div className="flex items-start">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mr-3">
            <Check className="w-5 h-5 text-green-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900">掌握基础语法</h3>
            <p className="text-sm text-gray-500">2天前完成</p>
          </div>
        </div>
      </div>

      {/* 里程碑 2 - 进行中 */}
      <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-4 mb-3 border-2 border-pink-200">
        <div className="flex items-start mb-4">
          <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center mr-3">
            <Play className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 mb-1">理解面向对象</h3>
            <p className="text-sm text-gray-600">还需 12 天</p>
          </div>
        </div>
        <button className="w-full bg-pink-500 text-white font-semibold py-3 rounded-xl">
          继续当前任务
        </button>
      </div>
    </div>
  </div>
);

// 路径方案 3: 横向滚动卡片
const PathDesign3 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">学习路径</h1>
      <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-2xl p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm opacity-90">总体进度</span>
          <span className="text-2xl font-bold">40%</span>
        </div>
        <div className="h-2 bg-white/30 rounded-full">
          <div className="h-full bg-white rounded-full" style={{ width: '40%' }}></div>
        </div>
      </div>
    </div>

    {/* 里程碑横向滚动 */}
    <div className="px-6 mb-4">
      <h2 className="font-semibold text-gray-900 mb-3">里程碑</h2>
      <div className="flex space-x-3 overflow-x-auto pb-2">
        <div className="flex-shrink-0 w-64 bg-pink-50 rounded-2xl p-4 border-2 border-pink-300">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center mr-2">
              <Play className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs bg-pink-500 text-white px-2 py-0.5 rounded-full">进行中</span>
          </div>
          <h3 className="font-bold text-gray-900 mb-1">理解面向对象</h3>
          <p className="text-sm text-gray-600">还需 12 天</p>
        </div>
      </div>
    </div>

    {/* 底部导航 */}
    <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 px-6 py-3 bg-white">
      <div className="flex justify-around items-center">
        <Home className="w-6 h-6 text-gray-400" />
        <TrendingUp className="w-6 h-6 text-pink-500" />
        <BookOpen className="w-6 h-6 text-gray-400" />
        <User className="w-6 h-6 text-gray-400" />
      </div>
    </div>
  </div>
);

// ==================== 学习记录页设计方案 ====================

// 记录方案 1: 工具栏式
const RecordDesign1 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-4 border-b border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-xl font-bold text-gray-900">今日学习记录</h1>
        <button className="text-gray-600">
          <X className="w-6 h-6" />
        </button>
      </div>
      <p className="text-sm text-gray-500">2025年10月8日 星期二</p>
    </div>

    {/* 工具栏 */}
    <div className="px-6 py-3 border-b border-gray-100">
      <div className="flex space-x-2">
        <button className="flex-1 bg-pink-50 text-pink-500 border-2 border-pink-500 rounded-xl py-2 flex items-center justify-center">
          <Edit3 className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">文字</span>
        </button>
        <button className="flex-1 bg-white text-gray-600 border-2 border-gray-200 rounded-xl py-2 flex items-center justify-center">
          <Camera className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">图片</span>
        </button>
      </div>
    </div>

    {/* 编辑区 */}
    <div className="flex-1 px-6 py-4 overflow-y-auto">
      <textarea
        placeholder="记录今天的学习内容..."
        className="w-full h-full border-none outline-none resize-none text-gray-900"
      />
    </div>

    {/* 底部 */}
    <div className="px-6 py-4 border-t border-gray-100">
      <button className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold py-4 rounded-2xl">
        保存记录
      </button>
    </div>
  </div>
);

// 记录方案 2: 卡片式多内容
const RecordDesign2 = () => (
  <div className="h-full bg-gray-50 flex flex-col">
    {/* 顶部 */}
    <div className="bg-white px-6 pt-16 pb-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">学习记录</h1>
          <p className="text-sm text-gray-500">10月8日 · 星期二</p>
        </div>
        <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>

    {/* 内容区 */}
    <div className="flex-1 p-4 overflow-y-auto pb-32">
      {/* 文字输入卡片 */}
      <div className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
        <div className="flex items-center mb-3">
          <Edit3 className="w-5 h-5 text-pink-500 mr-2" />
          <h3 className="font-semibold text-gray-900">学习笔记</h3>
        </div>
        <textarea
          placeholder="记录今天学到的内容..."
          className="w-full h-32 border-none outline-none resize-none text-gray-900"
        />
      </div>

      {/* 时长记录 */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center mb-3">
          <Clock className="w-5 h-5 text-orange-500 mr-2" />
          <h3 className="font-semibold text-gray-900">学习时长</h3>
        </div>
        <input
          type="number"
          defaultValue="60"
          className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-center text-2xl font-bold"
        />
      </div>
    </div>

    {/* 底部保存 */}
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4">
      <button className="w-full bg-pink-500 text-white font-semibold py-4 rounded-2xl">
        保存记录
      </button>
    </div>
  </div>
);

// 记录方案 3: 极简快速
const RecordDesign3 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-6">
      <div className="flex items-center justify-between mb-6">
        <button className="text-gray-600">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm text-gray-500">10月8日</span>
        <button className="text-pink-500 font-semibold">保存</button>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">今天学了什么?</h1>
    </div>

    {/* 快速输入 */}
    <div className="flex-1 px-6 overflow-y-auto pb-20">
      <textarea
        placeholder="开始输入..."
        className="w-full h-48 text-lg text-gray-900 border-none outline-none resize-none mb-6"
      />

      {/* 快捷工具 */}
      <div className="grid grid-cols-4 gap-3">
        <button className="aspect-square bg-gray-50 rounded-2xl flex flex-col items-center justify-center">
          <Camera className="w-6 h-6 mb-1" />
          <span className="text-xs">图片</span>
        </button>
        <button className="aspect-square bg-gray-50 rounded-2xl flex flex-col items-center justify-center">
          <Clock className="w-6 h-6 mb-1" />
          <span className="text-xs">时长</span>
        </button>
      </div>
    </div>

    {/* 浮动保存 */}
    <div className="absolute bottom-6 right-6">
      <button className="w-14 h-14 bg-pink-500 rounded-full shadow-lg flex items-center justify-center">
        <Check className="w-6 h-6 text-white" />
      </button>
    </div>
  </div>
);

// ==================== AI 总结报告页设计方案 ====================

// AI总结方案 1: 数据卡片式
const SummaryDesign1 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900">本周学习总结</h1>
        <X className="w-6 h-6 text-gray-600" />
      </div>
      <p className="text-sm text-gray-500">2025年10月1日 - 10月7日</p>
    </div>

    {/* 卡片区域 */}
    <div className="flex-1 px-6 overflow-y-auto pb-20">
      {/* 关键数据 */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-6 mb-4">
        <Clock className="w-10 h-10 text-blue-500 mb-3" />
        <p className="text-4xl font-bold text-gray-900 mb-2">12 小时</p>
        <p className="text-sm text-gray-600">本周学习时长</p>
        <p className="text-xs text-blue-600 mt-2">比上周多 2 小时</p>
      </div>

      {/* 进度对比 */}
      <div className="bg-white rounded-2xl p-6 mb-4 border-2 border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">任务完成情况</h3>
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="transform -rotate-90 w-32 h-32">
            <circle cx="64" cy="64" r="56" stroke="#EBEBEB" strokeWidth="12" fill="none" />
            <circle cx="64" cy="64" r="56" stroke="#FF385C" strokeWidth="12" fill="none"
              strokeDasharray="351.86" strokeDashoffset="70" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-gray-900">80%</span>
          </div>
        </div>
        <p className="text-center text-sm text-gray-600">本周完成 8/10 任务</p>
      </div>

      {/* AI 建议 */}
      <div className="bg-pink-50 rounded-2xl p-4 border border-pink-100">
        <div className="flex items-start">
          <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mr-3">
            <Star className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">AI 建议</p>
            <p className="text-sm text-gray-600">建议增加实践练习比例，理论与实践结合效果更好</p>
          </div>
        </div>
      </div>
    </div>

    {/* 底部按钮 */}
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-6">
      <button className="w-full bg-pink-500 text-white font-semibold py-4 rounded-2xl">
        继续努力
      </button>
    </div>
  </div>
);

// AI总结方案 2: 图表分析式
const SummaryDesign2 = () => (
  <div className="h-full bg-gradient-to-b from-pink-50 to-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">周报告</h1>
          <p className="text-sm text-gray-500">第 3 周</p>
        </div>
        <button className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center">
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>

    {/* 内容 */}
    <div className="flex-1 px-6 overflow-y-auto pb-24">
      {/* 学习时长图表 */}
      <div className="bg-white rounded-3xl p-6 mb-4 shadow-lg">
        <h3 className="font-bold text-gray-900 mb-4">每日学习时长</h3>
        <div className="flex items-end justify-between h-32">
          <div className="flex flex-col items-center">
            <div className="w-8 bg-pink-500 rounded-t" style={{ height: '60%' }}></div>
            <span className="text-xs text-gray-500 mt-2">一</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-8 bg-pink-500 rounded-t" style={{ height: '80%' }}></div>
            <span className="text-xs text-gray-500 mt-2">二</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-8 bg-pink-500 rounded-t" style={{ height: '90%' }}></div>
            <span className="text-xs text-gray-500 mt-2">三</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-8 bg-pink-500 rounded-t" style={{ height: '70%' }}></div>
            <span className="text-xs text-gray-500 mt-2">四</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-8 bg-pink-500 rounded-t" style={{ height: '85%' }}></div>
            <span className="text-xs text-gray-500 mt-2">五</span>
          </div>
        </div>
      </div>

      {/* 成就徽章 */}
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-6 border-2 border-yellow-200">
        <div className="flex items-center mb-3">
          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mr-4">
            <Award className="w-8 h-8 text-white" />
          </div>
          <div>
            <p className="font-bold text-gray-900">连续学习 15 天!</p>
            <p className="text-sm text-gray-600">超过 75% 的用户</p>
          </div>
        </div>
      </div>
    </div>

    {/* 底部反馈 */}
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">这个总结准确吗?</span>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg">👍 准确</button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg">👎 不准确</button>
        </div>
      </div>
    </div>
  </div>
);

// AI总结方案 3: 简约列表式
const SummaryDesign3 = () => (
  <div className="h-full bg-white flex flex-col">
    {/* 顶部 */}
    <div className="px-6 pt-16 pb-4 border-b border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">学习总结</h1>
          <p className="text-sm text-gray-500">本周 · 10月1-7日</p>
        </div>
        <X className="w-6 h-6 text-gray-600" />
      </div>
    </div>

    {/* 列表内容 */}
    <div className="flex-1 px-6 py-6 overflow-y-auto">
      <div className="space-y-4">
        {/* 数据项 */}
        <div className="flex items-center justify-between py-4 border-b border-gray-100">
          <div className="flex items-center">
            <Clock className="w-6 h-6 text-blue-500 mr-3" />
            <div>
              <p className="font-semibold text-gray-900">学习时长</p>
              <p className="text-sm text-gray-500">本周累计</p>
            </div>
          </div>
          <span className="text-2xl font-bold text-gray-900">12h</span>
        </div>

        <div className="flex items-center justify-between py-4 border-b border-gray-100">
          <div className="flex items-center">
            <Check className="w-6 h-6 text-green-500 mr-3" />
            <div>
              <p className="font-semibold text-gray-900">任务完成</p>
              <p className="text-sm text-gray-500">完成率 80%</p>
            </div>
          </div>
          <span className="text-2xl font-bold text-gray-900">8/10</span>
        </div>

        <div className="flex items-center justify-between py-4 border-b border-gray-100">
          <div className="flex items-center">
            <Flame className="w-6 h-6 text-orange-500 mr-3" />
            <div>
              <p className="font-semibold text-gray-900">连续天数</p>
              <p className="text-sm text-gray-500">保持良好</p>
            </div>
          </div>
          <span className="text-2xl font-bold text-gray-900">15</span>
        </div>
      </div>

      {/* AI 评价 */}
      <div className="mt-6 bg-pink-50 rounded-2xl p-4">
        <p className="text-sm text-gray-600 leading-relaxed">
          本周表现优秀！学习时长稳定，任务完成率高。建议下周增加更多实践项目，巩固所学知识。
        </p>
      </div>
    </div>

    {/* 底部 */}
    <div className="border-t border-gray-100 p-6">
      <button className="w-full bg-pink-500 text-white font-semibold py-4 rounded-xl">
        查看详细报告
      </button>
    </div>
  </div>
);

// ==================== 主展示组件 ====================

const GoalPlannerShowcase = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* 标题 */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI 目标规划助手 - UI 设计方案</h1>
          <p className="text-gray-600">基于 Airbnb 设计系统的移动端设计展示</p>
        </div>

        {/* 首页设计 */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">1. 首页 (目标概览)</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 1: 卡片式进度">
                <HomeDesign1 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">大卡片 + 圆形进度环</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 2: 简约条形">
                <HomeDesign2 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">简洁设计 + 统计卡片</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 3: 活动流">
                <HomeDesign3 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">活动流 + 动态卡片</p>
            </div>
          </div>
        </div>

        {/* 目标创建流程 */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">2. 目标创建流程</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 1: 渐进式对话">
                <GoalCreationDesign1 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">步骤指示器 + 选项卡片</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 2: 卡片式输入">
                <GoalCreationDesign2 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">AI 提示 + 输入区</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 3: 极简步骤">
                <GoalCreationDesign3 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">简洁流程 + 快速设置</p>
            </div>
          </div>
        </div>

        {/* 学习路径时间线 */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">3. 学习路径时间线</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 1: 垂直时间线">
                <PathDesign1 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">状态节点 + 时间线</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 2: 可展开卡片">
                <PathDesign2 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">卡片式 + 展开详情</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 3: 横向滚动">
                <PathDesign3 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">横向卡片 + 滑动浏览</p>
            </div>
          </div>
        </div>

        {/* 学习记录页 */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">4. 学习记录页</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 1: 工具栏式">
                <RecordDesign1 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">多媒体工具栏 + 输入区</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 2: 多卡片内容">
                <RecordDesign2 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">分类卡片 + 丰富内容</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 3: 快速记录">
                <RecordDesign3 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">极简输入 + 快捷操作</p>
            </div>
          </div>
        </div>

        {/* AI 总结报告页 */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">5. AI 总结报告页</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 1: 数据卡片">
                <SummaryDesign1 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">数据卡片 + 圆形进度</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 2: 图表分析">
                <SummaryDesign2 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">柱状图 + 趋势分析</p>
            </div>
            <div className="flex flex-col items-center">
              <IPhoneFrame title="方案 3: 简约列表">
                <SummaryDesign3 />
              </IPhoneFrame>
              <p className="mt-4 text-sm text-gray-600 text-center">列表式 + 关键指标</p>
            </div>
          </div>
        </div>

        {/* 设计系统说明 */}
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-4">设计系统特点</h3>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">色彩</h4>
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-pink-500 rounded-lg mr-3"></div>
                <span className="text-sm text-gray-600">#FF385C - 品牌主色</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-900 rounded-lg mr-3"></div>
                <span className="text-sm text-gray-600">#222222 - 主文本</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">圆角</h4>
              <p className="text-sm text-gray-600">8px - 按钮</p>
              <p className="text-sm text-gray-600">12px - 卡片</p>
              <p className="text-sm text-gray-600">16px - 大卡片</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">间距</h4>
              <p className="text-sm text-gray-600">基于 4px 系统</p>
              <p className="text-sm text-gray-600">16px - 标准边距</p>
              <p className="text-sm text-gray-600">24px - 卡片内边距</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalPlannerShowcase;
