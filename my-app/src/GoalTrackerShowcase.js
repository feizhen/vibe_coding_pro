import React from 'react';
import { Target, Calendar, TrendingUp, BookOpen, CheckCircle2, Plus, ChevronRight, Edit3, Play, MoreVertical, Clock, Award, TrendingDown, LineChart, BarChart3, Camera, CheckSquare, Search, Filter, Bell, User, Settings, Flag } from 'lucide-react';

// iPhone 设备框架组件
const IPhoneFrame = ({ children, title }) => (
  <div className="relative mx-auto" style={{ width: '375px' }}>
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-[#0A0E27] rounded-b-3xl z-10"></div>
    <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border-8 border-[#0A0E27]">
      <div className="h-11 bg-white flex items-center justify-between px-8 pt-2">
        <span className="text-xs font-semibold text-[#0A0E27]">9:41</span>
        <div className="flex items-center space-x-1">
          <div className="w-4 h-3 border border-[#0A0E27] rounded-sm relative">
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0.5 h-1 bg-[#0A0E27]"></div>
          </div>
        </div>
      </div>
      <div className="bg-[#F8F8F8] overflow-hidden" style={{ height: '750px' }}>
        {children}
      </div>
      <div className="h-8 bg-white flex justify-center items-center">
        <div className="w-32 h-1 bg-[#0A0E27] rounded-full"></div>
      </div>
    </div>
    {title && (
      <div className="text-center mt-4 text-sm font-medium text-[#2C2C2E]">{title}</div>
    )}
  </div>
);

// 方案 1: 目标列表页 - 卡片视图
const GoalListVariant1 = () => (
  <div className="h-full flex flex-col bg-[#F8F8F8] p-4">
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-3xl font-bold text-[#0A0E27]">我的目标</h1>
      <Settings className="w-6 h-6 text-[#8E8E93]" />
    </div>

    <div className="flex-1 space-y-4 overflow-y-auto">
      {/* 活跃目标卡片 */}
      <div className="bg-[#A8D96F] rounded-3xl p-5 shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[#0A0E27] mb-1">学习 Python 编程</h3>
            <p className="text-sm text-[#2C2C2E]">还剩 45 天</p>
          </div>
          <div className="relative w-16 h-16">
            <svg className="transform -rotate-90" width="64" height="64">
              <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.3)" strokeWidth="4" fill="none" />
              <circle cx="32" cy="32" r="28" stroke="#FFFFFF" strokeWidth="4" fill="none"
                strokeDasharray="176" strokeDashoffset="44" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-semibold text-[#0A0E27]">75%</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-[#2C2C2E]" />
            <span className="text-sm text-[#2C2C2E]">每天 2 小时</span>
          </div>
          <ChevronRight className="w-5 h-5 text-[#0A0E27]" />
        </div>
      </div>

      {/* 普通目标卡片 */}
      <div className="bg-white rounded-3xl p-5 shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[#0A0E27] mb-1">每天阅读 30 分钟</h3>
            <p className="text-sm text-[#8E8E93]">还剩 82 天</p>
          </div>
          <div className="relative w-16 h-16">
            <svg className="transform -rotate-90" width="64" height="64">
              <circle cx="32" cy="32" r="28" stroke="#F2F2F7" strokeWidth="4" fill="none" />
              <circle cx="32" cy="32" r="28" stroke="#5B6FED" strokeWidth="4" fill="none"
                strokeDasharray="176" strokeDashoffset="105.6" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-semibold text-[#0A0E27]">40%</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-[#8E8E93]" />
            <span className="text-sm text-[#8E8E93]">每天 30 分钟</span>
          </div>
          <ChevronRight className="w-5 h-5 text-[#8E8E93]" />
        </div>
      </div>

      {/* 已完成目标 */}
      <div className="bg-white rounded-3xl p-5 shadow-sm opacity-60">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[#0A0E27] mb-1 line-through">完成在线课程</h3>
            <p className="text-sm text-[#8E8E93]">已完成</p>
          </div>
          <CheckCircle2 className="w-8 h-8 text-[#34C759]" />
        </div>
      </div>
    </div>

    {/* 悬浮添加按钮 */}
    <button className="absolute bottom-24 right-8 w-14 h-14 bg-[#0A0E27] rounded-full flex items-center justify-center shadow-lg">
      <Plus className="w-6 h-6 text-white" />
    </button>

    {/* 底部导航栏 */}
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#C7C7CC]/30">
      <div className="flex justify-around items-center px-6 pt-2 pb-6">
        <div className="flex flex-col items-center space-y-1">
          <Target className="w-6 h-6 text-[#0A0E27]" strokeWidth={2.5} />
          <span className="text-[10px] font-semibold text-[#0A0E27]">目标</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <Calendar className="w-6 h-6 text-[#8E8E93]" strokeWidth={2} />
          <span className="text-[10px] text-[#8E8E93]">日志</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <TrendingUp className="w-6 h-6 text-[#8E8E93]" strokeWidth={2} />
          <span className="text-[10px] text-[#8E8E93]">总结</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <User className="w-6 h-6 text-[#8E8E93]" strokeWidth={2} />
          <span className="text-[10px] text-[#8E8E93]">我的</span>
        </div>
      </div>
    </div>
  </div>
);

// 方案 2: 目标列表页 - 紧凑列表视图
const GoalListVariant2 = () => (
  <div className="h-full flex flex-col bg-[#F8F8F8]">
    <div className="bg-white px-4 pt-2 pb-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-[#0A0E27]">目标</h1>
        <div className="flex items-center space-x-3">
          <Filter className="w-5 h-5 text-[#8E8E93]" />
          <Plus className="w-5 h-5 text-[#5B6FED]" />
        </div>
      </div>

      <div className="flex space-x-2">
        <button className="px-4 py-2 bg-[#0A0E27] text-white text-sm font-medium rounded-full">
          进行中
        </button>
        <button className="px-4 py-2 bg-[#F2F2F7] text-[#8E8E93] text-sm font-medium rounded-full">
          已完成
        </button>
        <button className="px-4 py-2 bg-[#F2F2F7] text-[#8E8E93] text-sm font-medium rounded-full">
          已暂停
        </button>
      </div>
    </div>

    <div className="flex-1 px-4 pt-4 space-y-3 overflow-y-auto">
      {/* 目标列表项 */}
      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center space-x-4">
        <div className="relative w-12 h-12 flex-shrink-0">
          <svg className="transform -rotate-90" width="48" height="48">
            <circle cx="24" cy="24" r="20" stroke="#F2F2F7" strokeWidth="3" fill="none" />
            <circle cx="24" cy="24" r="20" stroke="#A8D96F" strokeWidth="3" fill="none"
              strokeDasharray="125.6" strokeDashoffset="31.4" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-[#2D8659]" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-[#0A0E27] mb-1 truncate">学习 Python 编程</h3>
          <div className="flex items-center space-x-3 text-xs text-[#8E8E93]">
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              45天
            </span>
            <span>75% 完成</span>
          </div>
        </div>

        <ChevronRight className="w-5 h-5 text-[#C7C7CC] flex-shrink-0" />
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center space-x-4">
        <div className="relative w-12 h-12 flex-shrink-0">
          <svg className="transform -rotate-90" width="48" height="48">
            <circle cx="24" cy="24" r="20" stroke="#F2F2F7" strokeWidth="3" fill="none" />
            <circle cx="24" cy="24" r="20" stroke="#5B6FED" strokeWidth="3" fill="none"
              strokeDasharray="125.6" strokeDashoffset="75.36" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-[#5B6FED]" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-[#0A0E27] mb-1 truncate">每天阅读 30 分钟</h3>
          <div className="flex items-center space-x-3 text-xs text-[#8E8E93]">
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              82天
            </span>
            <span>40% 完成</span>
          </div>
        </div>

        <ChevronRight className="w-5 h-5 text-[#C7C7CC] flex-shrink-0" />
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center space-x-4">
        <div className="relative w-12 h-12 flex-shrink-0">
          <svg className="transform -rotate-90" width="48" height="48">
            <circle cx="24" cy="24" r="20" stroke="#F2F2F7" strokeWidth="3" fill="none" />
            <circle cx="24" cy="24" r="20" stroke="#FF9C41" strokeWidth="3" fill="none"
              strokeDasharray="125.6" strokeDashoffset="100.48" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Target className="w-5 h-5 text-[#FF9C41]" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-[#0A0E27] mb-1 truncate">健身计划</h3>
          <div className="flex items-center space-x-3 text-xs text-[#8E8E93]">
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              120天
            </span>
            <span>20% 完成</span>
          </div>
        </div>

        <ChevronRight className="w-5 h-5 text-[#C7C7CC] flex-shrink-0" />
      </div>
    </div>

    {/* 底部导航栏 */}
    <div className="bg-white border-t border-[#C7C7CC]/30 px-8 pt-2 pb-8">
      <div className="flex justify-around items-center">
        <div className="flex flex-col items-center space-y-1">
          <Target className="w-6 h-6 text-[#0A0E27]" />
          <span className="text-xs font-semibold text-[#0A0E27]">目标</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <Calendar className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">日志</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <LineChart className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">总结</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <User className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">我的</span>
        </div>
      </div>
    </div>
  </div>
);

// 方案 3: 目标列表页 - 进度焦点视图
const GoalListVariant3 = () => (
  <div className="h-full flex flex-col bg-[#F8F8F8]">
    {/* 头部统计 */}
    <div className="bg-gradient-to-br from-[#5B6FED] to-[#A8D96F] px-4 pt-2 pb-8">
      <div className="flex items-center justify-between mb-6">
        <Bell className="w-6 h-6 text-white" />
        <Settings className="w-6 h-6 text-white" />
      </div>

      <div className="text-white mb-4">
        <h2 className="text-sm font-medium opacity-90 mb-1">你好，学习者</h2>
        <h1 className="text-3xl font-bold">继续前进！</h1>
      </div>

      <div className="flex space-x-3">
        <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-4">
          <div className="text-3xl font-bold text-white mb-1">3</div>
          <div className="text-xs text-white/90">活跃目标</div>
        </div>
        <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-4">
          <div className="text-3xl font-bold text-white mb-1">67%</div>
          <div className="text-xs text-white/90">平均进度</div>
        </div>
        <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-4">
          <div className="text-3xl font-bold text-white mb-1">28</div>
          <div className="text-xs text-white/90">连续天数</div>
        </div>
      </div>
    </div>

    {/* 目标列表 */}
    <div className="flex-1 -mt-4 px-4 pt-4 space-y-3 overflow-y-auto">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-[#0A0E27]">进行中的目标</h3>
        <button className="text-sm text-[#5B6FED] font-medium">查看全部</button>
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-lg font-semibold text-[#0A0E27] mb-1">学习 Python 编程</h4>
            <p className="text-sm text-[#8E8E93]">第 45 天 · 共 60 天</p>
          </div>
          <MoreVertical className="w-5 h-5 text-[#8E8E93]" />
        </div>

        <div className="relative h-2 bg-[#F2F2F7] rounded-full mb-3">
          <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#A8D96F] to-[#7BC96C] rounded-full" style={{ width: '75%' }}></div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-[#8E8E93]">75% 完成</span>
          <div className="flex items-center text-[#2D8659]">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span className="font-medium">按计划进行</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-lg font-semibold text-[#0A0E27] mb-1">每天阅读 30 分钟</h4>
            <p className="text-sm text-[#8E8E93]">第 18 天 · 共 100 天</p>
          </div>
          <MoreVertical className="w-5 h-5 text-[#8E8E93]" />
        </div>

        <div className="relative h-2 bg-[#F2F2F7] rounded-full mb-3">
          <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#5B6FED] to-[#8B9FED] rounded-full" style={{ width: '40%' }}></div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-[#8E8E93]">40% 完成</span>
          <div className="flex items-center text-[#FF9C41]">
            <TrendingDown className="w-4 h-4 mr-1" />
            <span className="font-medium">需要加油</span>
          </div>
        </div>
      </div>
    </div>

    {/* 悬浮添加按钮 */}
    <button className="absolute bottom-24 right-6 w-16 h-16 bg-[#0A0E27] rounded-full flex items-center justify-center shadow-2xl">
      <Plus className="w-7 h-7 text-white" />
    </button>

    {/* 底部导航栏 */}
    <div className="bg-white border-t border-[#C7C7CC]/30 px-8 pt-2 pb-8">
      <div className="flex justify-around items-center">
        <div className="flex flex-col items-center space-y-1">
          <Target className="w-6 h-6 text-[#0A0E27]" />
          <span className="text-xs font-semibold text-[#0A0E27]">目标</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <Calendar className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">日志</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <BarChart3 className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">总结</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <User className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">我的</span>
        </div>
      </div>
    </div>
  </div>
);

// 学习路径页面 - 时间轴视图
const LearningPathView = () => (
  <div className="h-full flex flex-col bg-[#F8F8F8]">
    <div className="bg-white px-4 pt-2 pb-4">
      <div className="flex items-center mb-4">
        <button className="mr-4">
          <ChevronRight className="w-6 h-6 text-[#0A0E27] transform rotate-180" />
        </button>
        <h1 className="text-xl font-semibold text-[#0A0E27] flex-1">学习路径</h1>
        <button>
          <Edit3 className="w-5 h-5 text-[#5B6FED]" />
        </button>
      </div>

      <div className="bg-[#A8D96F] rounded-2xl p-4">
        <h2 className="text-lg font-semibold text-[#0A0E27] mb-2">学习 Python 编程</h2>
        <div className="flex items-center space-x-4 text-sm text-[#2C2C2E]">
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            60 天计划
          </span>
          <span>已完成 45 天</span>
        </div>
      </div>
    </div>

    <div className="flex-1 px-4 pt-2 overflow-y-auto">
      {/* 时间轴项目 */}
      <div className="relative">
        {/* 已完成阶段 */}
        <div className="flex pb-6">
          <div className="flex flex-col items-center mr-4">
            <div className="w-8 h-8 bg-[#34C759] rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div className="w-0.5 flex-1 bg-[#34C759] mt-2"></div>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm mb-2">
            <h3 className="text-base font-semibold text-[#0A0E27] mb-2">阶段 1: 基础语法</h3>
            <p className="text-sm text-[#8E8E93] mb-3">学习Python基本语法、变量、数据类型和控制流程</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#8E8E93]">14 天</span>
              <span className="text-xs font-medium text-[#34C759]">已完成</span>
            </div>
          </div>
        </div>

        {/* 当前阶段 */}
        <div className="flex pb-6">
          <div className="flex flex-col items-center mr-4">
            <div className="w-8 h-8 bg-[#5B6FED] rounded-full flex items-center justify-center animate-pulse">
              <Play className="w-4 h-4 text-white fill-current" />
            </div>
            <div className="w-0.5 flex-1 bg-[#C7C7CC] mt-2"></div>
          </div>
          <div className="flex-1 bg-[#E8EAFF] border-2 border-[#5B6FED] rounded-2xl p-4 shadow-sm mb-2">
            <h3 className="text-base font-semibold text-[#0A0E27] mb-2">阶段 2: 函数与模块</h3>
            <p className="text-sm text-[#2C2C2E] mb-3">深入学习函数定义、参数传递和模块导入机制</p>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[#8E8E93]">21 天</span>
              <span className="text-xs font-medium text-[#5B6FED]">进行中 - 第 12 天</span>
            </div>
            <div className="relative h-1.5 bg-white rounded-full">
              <div className="absolute left-0 top-0 h-full bg-[#5B6FED] rounded-full" style={{ width: '57%' }}></div>
            </div>
          </div>
        </div>

        {/* 未来阶段 */}
        <div className="flex pb-6">
          <div className="flex flex-col items-center mr-4">
            <div className="w-8 h-8 bg-[#F2F2F7] rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-[#C7C7CC] rounded-full"></div>
            </div>
            <div className="w-0.5 flex-1 bg-[#C7C7CC] mt-2"></div>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm mb-2 opacity-60">
            <h3 className="text-base font-semibold text-[#0A0E27] mb-2">阶段 3: 面向对象编程</h3>
            <p className="text-sm text-[#8E8E93] mb-3">学习类、对象、继承和多态等OOP概念</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#8E8E93]">18 天</span>
              <span className="text-xs text-[#8E8E93]">未开始</span>
            </div>
          </div>
        </div>

        {/* 里程碑 */}
        <div className="flex pb-6">
          <div className="flex flex-col items-center mr-4">
            <div className="w-8 h-8 bg-[#FF9C41] rounded-full flex items-center justify-center">
              <Flag className="w-5 h-5 text-white" />
            </div>
            <div className="w-0.5 flex-1 bg-[#C7C7CC] mt-2"></div>
          </div>
          <div className="flex-1 bg-[#FFF4E6] border-2 border-[#FF9C41] rounded-2xl p-4 shadow-sm mb-2">
            <div className="flex items-center mb-2">
              <Award className="w-5 h-5 text-[#FF9C41] mr-2" />
              <h3 className="text-base font-semibold text-[#0A0E27]">里程碑: 完成基础项目</h3>
            </div>
            <p className="text-sm text-[#2C2C2E] mb-3">使用所学知识独立完成一个小型Python项目</p>
            <span className="text-xs text-[#8E8E93]">预计第 45 天</span>
          </div>
        </div>

        {/* 最后阶段 */}
        <div className="flex">
          <div className="flex flex-col items-center mr-4">
            <div className="w-8 h-8 bg-[#F2F2F7] rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-[#C7C7CC] rounded-full"></div>
            </div>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm opacity-60">
            <h3 className="text-base font-semibold text-[#0A0E27] mb-2">阶段 4: 实战项目</h3>
            <p className="text-sm text-[#8E8E93] mb-3">完成综合项目，巩固所有知识点</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#8E8E93]">7 天</span>
              <span className="text-xs text-[#8E8E93]">未开始</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// 每日学习日志页面
const DailyJournalView = () => (
  <div className="h-full flex flex-col bg-[#F8F8F8]">
    <div className="bg-white px-4 pt-2 pb-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-[#0A0E27]">今日学习</h1>
        <Search className="w-5 h-5 text-[#8E8E93]" />
      </div>

      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        {['日', '一', '二', '三', '四', '五', '六'].map((day, idx) => (
          <div key={idx} className={`flex flex-col items-center justify-center w-12 h-14 rounded-xl flex-shrink-0 ${idx === 3 ? 'bg-[#5B6FED] text-white' : 'bg-[#F2F2F7] text-[#8E8E93]'}`}>
            <span className="text-xs">{day}</span>
            <span className="text-lg font-semibold">{8 + idx}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="flex-1 px-4 pt-4 space-y-4 overflow-y-auto pb-24">
      <div className="bg-[#A8D96F] rounded-2xl p-4">
        <h3 className="text-sm font-medium text-[#0A0E27] mb-2">当前目标</h3>
        <p className="text-lg font-semibold text-[#0A0E27]">学习 Python 编程 - 阶段 2</p>
        <p className="text-sm text-[#2C2C2E] mt-1">建议学习：函数参数与返回值</p>
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#0A0E27]">学习记录</h3>
        <span className="text-sm text-[#8E8E93]">3 条记录</span>
      </div>

      {/* 文字记录 */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-[#E8EAFF] rounded-xl flex items-center justify-center flex-shrink-0">
            <Edit3 className="w-5 h-5 text-[#5B6FED]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#0A0E27]">笔记</span>
              <span className="text-xs text-[#8E8E93]">14:30</span>
            </div>
            <p className="text-sm text-[#2C2C2E] leading-relaxed">
              今天学习了Python函数的参数传递机制，理解了位置参数、关键字参数和默认参数的区别。通过几个练习题加深了理解。
            </p>
          </div>
        </div>
      </div>

      {/* 图片记录 */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-[#FFF4E6] rounded-xl flex items-center justify-center flex-shrink-0">
            <Camera className="w-5 h-5 text-[#FF9C41]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#0A0E27]">照片</span>
              <span className="text-xs text-[#8E8E93]">16:45</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-square bg-[#F2F2F7] rounded-xl"></div>
              <div className="aspect-square bg-[#F2F2F7] rounded-xl"></div>
              <div className="aspect-square bg-[#F2F2F7] rounded-xl"></div>
            </div>
            <p className="text-sm text-[#8E8E93] mt-2">笔记截图和代码示例</p>
          </div>
        </div>
      </div>

      {/* 待办事项记录 */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-[#E6F4F1] rounded-xl flex items-center justify-center flex-shrink-0">
            <CheckSquare className="w-5 h-5 text-[#2D8659]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-[#0A0E27]">待办清单</span>
              <span className="text-xs text-[#8E8E93]">19:20</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-[#34C759] rounded-md flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-[#8E8E93] line-through">完成课程视频 3.1-3.3</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-[#34C759] rounded-md flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-[#8E8E93] line-through">练习题 10 道</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-[#C7C7CC] rounded-md"></div>
                <span className="text-sm text-[#2C2C2E]">复习笔记并总结</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-[#8E8E93]">
              完成度: 2/3
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* 悬浮添加按钮 */}
    <div className="absolute bottom-24 right-6">
      <button className="w-14 h-14 bg-[#0A0E27] rounded-full flex items-center justify-center shadow-lg mb-3">
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>

    {/* 底部导航栏 */}
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#C7C7CC]/30 px-8 pt-2 pb-8">
      <div className="flex justify-around items-center">
        <div className="flex flex-col items-center space-y-1">
          <Target className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">目标</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <Calendar className="w-6 h-6 text-[#0A0E27]" />
          <span className="text-xs font-semibold text-[#0A0E27]">日志</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <TrendingUp className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">总结</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <User className="w-6 h-6 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">我的</span>
        </div>
      </div>
    </div>
  </div>
);

// 主展示组件
const GoalTrackerShowcase = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">智能目标达成助手 - UI 设计方案</h1>
          <p className="text-lg text-gray-600">基于 Origin 设计系统的移动端界面设计</p>
        </div>

        {/* 模块 1: 目标列表页 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">模块 1: 目标列表页</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <IPhoneFrame title="方案 1: 卡片视图">
                <GoalListVariant1 />
              </IPhoneFrame>
            </div>
            <div>
              <IPhoneFrame title="方案 2: 紧凑列表">
                <GoalListVariant2 />
              </IPhoneFrame>
            </div>
            <div>
              <IPhoneFrame title="方案 3: 进度焦点">
                <GoalListVariant3 />
              </IPhoneFrame>
            </div>
          </div>
        </div>

        {/* 模块 2: 学习路径页 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">模块 2: 学习路径页</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <IPhoneFrame title="方案 1: 时间轴视图">
                <LearningPathView />
              </IPhoneFrame>
            </div>
            <div className="flex items-center justify-center text-gray-400">
              <div className="text-center">
                <p className="text-lg">更多方案设计中...</p>
              </div>
            </div>
            <div className="flex items-center justify-center text-gray-400">
              <div className="text-center">
                <p className="text-lg">更多方案设计中...</p>
              </div>
            </div>
          </div>
        </div>

        {/* 模块 3: 每日学习日志 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">模块 3: 每日学习日志</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <IPhoneFrame title="方案 1: 时间轴记录">
                <DailyJournalView />
              </IPhoneFrame>
            </div>
            <div className="flex items-center justify-center text-gray-400">
              <div className="text-center">
                <p className="text-lg">更多方案设计中...</p>
              </div>
            </div>
            <div className="flex items-center justify-center text-gray-400">
              <div className="text-center">
                <p className="text-lg">更多方案设计中...</p>
              </div>
            </div>
          </div>
        </div>

        {/* 设计说明 */}
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">设计系统特点</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <h3 className="font-semibold text-lg mb-2">色彩系统</h3>
              <ul className="space-y-1 text-sm">
                <li>• 品牌深色: #0A0E27</li>
                <li>• 主绿色: #A8D96F (进度提示)</li>
                <li>• 强调蓝色: #5B6FED (交互元素)</li>
                <li>• 功能色: 成功绿/错误红/警告橙</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">组件规范</h3>
              <ul className="space-y-1 text-sm">
                <li>• 卡片圆角: 24px</li>
                <li>• 按钮高度: 48px</li>
                <li>• 图标尺寸: 24px (标准)</li>
                <li>• 间距系统: 4px 基础网格</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">排版系统</h3>
              <ul className="space-y-1 text-sm">
                <li>• H1: 34px/700 - 页面标题</li>
                <li>• H2: 28px/600 - 区块标题</li>
                <li>• Body: 15px/400 - 正文内容</li>
                <li>• Small: 13px/400 - 辅助信息</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">交互动效</h3>
              <ul className="space-y-1 text-sm">
                <li>• 标准过渡: 300ms ease-in-out</li>
                <li>• 快速反馈: 200ms ease-out</li>
                <li>• 按钮缩放: 0.96 (100ms)</li>
                <li>• 滑动动画: cubic-bezier</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalTrackerShowcase;
