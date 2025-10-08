import React, { useState } from 'react';
import { Target, ChevronRight, BookOpen, Image, Mic, Link, CheckSquare, Plus, Timer } from 'lucide-react';

const UXDesignShowcase = () => {
  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12 px-4">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-center text-4xl font-bold text-[#1A1A1A] mb-12">
          AI 成长规划助手 - UI 设计展示
        </h1>

        {/* 三个页面横向排列 */}
        <div className="flex gap-8 justify-center overflow-x-auto pb-8">
          {/* 页面 1: 欢迎页 */}
          <WelcomeScreen />

          {/* 页面 2: 创建目标页 */}
          <CreateGoalScreen />

          {/* 页面 3: 学习日志记录页 */}
          <DailyJournalScreen />
        </div>
      </div>
    </div>
  );
};

// 页面 1: 欢迎页
const WelcomeScreen = () => {
  return (
    <div className="w-[375px] h-[812px] bg-white rounded-[32px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden flex-shrink-0">
      {/* iPhone 状态栏 */}
      <div className="h-11 bg-white flex items-center justify-center">
        <div className="w-[120px] h-[20px] bg-[#1A1A1A] rounded-full"></div>
      </div>

      {/* 内容区域 */}
      <div className="flex flex-col items-center justify-between h-[calc(100%-44px)] px-6 py-12">
        <div className="flex-1 flex flex-col items-center justify-center">
          {/* 品牌 Logo */}
          <div className="w-16 h-16 bg-[#7FFF00] rounded-xl flex items-center justify-center mb-8 shadow-[0_4px_20px_rgba(127,255,0,0.3)]">
            <Target className="w-10 h-10 text-[#1A1A1A]" strokeWidth={2.5} />
          </div>

          {/* 产品名称 */}
          <h1 className="text-[32px] leading-[40px] font-semibold text-[#1A1A1A] mb-4 tracking-[-0.5px] text-center">
            目标达成助手
          </h1>

          {/* 副标题 */}
          <p className="text-[18px] leading-[28px] text-[#707070] text-center max-w-[300px] mb-12">
            AI 驱动的个人成长规划，让目标从想法变为现实
          </p>

          {/* CTA 按钮组 */}
          <div className="w-full space-y-3">
            <button className="w-full h-12 bg-[#1A1A1A] text-white rounded-full text-base font-medium tracking-[0.2px] transition-all duration-150 hover:bg-[#000000] active:scale-[0.98]">
              开始使用
            </button>

            <button className="w-full h-12 bg-white border-[1.5px] border-[#1A1A1A] text-[#1A1A1A] rounded-full text-base font-medium tracking-[0.2px] transition-all duration-150 hover:bg-[#F8F9FA] active:scale-[0.98] flex items-center justify-center gap-2">
              了解更多
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 底部文字 */}
        <p className="text-xs text-[#9E9E9E] tracking-[0.3px] text-center">
          已帮助 10,000+ 用户实现目标
        </p>
      </div>
    </div>
  );
};

// 页面 2: 创建目标页
const CreateGoalScreen = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  return (
    <div className="w-[375px] h-[812px] bg-white rounded-[32px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden flex-shrink-0">
      {/* iPhone 状态栏 */}
      <div className="h-11 bg-white flex items-center justify-center">
        <div className="w-[120px] h-[20px] bg-[#1A1A1A] rounded-full"></div>
      </div>

      {/* 顶部导航 */}
      <div className="px-6 py-4 border-b border-[#E8E8E8]">
        <div className="flex items-center justify-between mb-4">
          <button className="text-[#707070] text-base font-medium">
            返回
          </button>
          <span className="text-sm text-[#707070]">
            {step} / {totalSteps}
          </span>
        </div>

        {/* 进度条 */}
        <div className="w-full h-1 bg-[#E8E8E8] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#7FFF00] transition-all duration-300 rounded-full"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-6 py-8 h-[calc(100%-160px)] overflow-y-auto">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-[24px] leading-[32px] font-semibold text-[#1A1A1A] mb-2 tracking-[-0.2px]">
                你想实现什么目标？
              </h2>
              <p className="text-sm text-[#707070]">
                清晰地描述你想要达成的目标
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                目标名称
              </label>
              <input
                type="text"
                placeholder="例如：学习 React 开发"
                className="w-full h-12 px-4 border-[1.5px] border-[#E8E8E8] rounded-lg text-base text-[#1A1A1A] placeholder:text-[#9E9E9E] focus:outline-none focus:border-[2px] focus:border-[#1A1A1A] transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                详细描述
              </label>
              <textarea
                placeholder="详细描述你的目标和期望达到的效果..."
                rows={4}
                className="w-full px-4 py-3 border-[1.5px] border-[#E8E8E8] rounded-lg text-base text-[#1A1A1A] placeholder:text-[#9E9E9E] focus:outline-none focus:border-[2px] focus:border-[#1A1A1A] transition-all duration-200 resize-none"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-[24px] leading-[32px] font-semibold text-[#1A1A1A] mb-2 tracking-[-0.2px]">
                你希望何时完成？
              </h2>
              <p className="text-sm text-[#707070]">
                设定一个合理的时间目标
              </p>
            </div>

            <div className="space-y-3">
              {['1 个月内', '3 个月内', '6 个月内', '1 年内', '自定义'].map((option) => (
                <button
                  key={option}
                  className="w-full h-14 px-4 border-[1.5px] border-[#E8E8E8] rounded-lg text-base text-[#1A1A1A] hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all duration-200 text-left flex items-center justify-between group"
                >
                  <span className="font-medium">{option}</span>
                  <ChevronRight className="w-5 h-5 text-[#9E9E9E] group-hover:text-[#1A1A1A]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-[24px] leading-[32px] font-semibold text-[#1A1A1A] mb-2 tracking-[-0.2px]">
                每天可以投入多少时间？
              </h2>
              <p className="text-sm text-[#707070]">
                根据你的实际情况选择
              </p>
            </div>

            <div className="space-y-3">
              {[
                { time: '每天 30 分钟', desc: '适合忙碌的工作日' },
                { time: '每天 1 小时', desc: '平衡工作和学习' },
                { time: '每天 2 小时', desc: '快速进步' },
                { time: '每周末 4 小时', desc: '周末集中学习' },
              ].map((option) => (
                <button
                  key={option.time}
                  className="w-full px-4 py-4 border-[1.5px] border-[#E8E8E8] rounded-lg hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all duration-200 text-left"
                >
                  <div className="font-medium text-base text-[#1A1A1A]">
                    {option.time}
                  </div>
                  <div className="text-sm text-[#707070] mt-1">
                    {option.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-[24px] leading-[32px] font-semibold text-[#1A1A1A] mb-2 tracking-[-0.2px]">
                你的当前基础？
              </h2>
              <p className="text-sm text-[#707070]">
                帮助 AI 更好地规划学习路径
              </p>
            </div>

            <div className="space-y-3">
              {[
                { level: '零基础', desc: '完全新手，从头开始' },
                { level: '初学者', desc: '有一些基本了解' },
                { level: '有一定经验', desc: '已经实践过一段时间' },
                { level: '进阶者', desc: '想要深入提升' },
              ].map((option) => (
                <button
                  key={option.level}
                  className="w-full px-4 py-4 border-[1.5px] border-[#E8E8E8] rounded-lg hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all duration-200 text-left"
                >
                  <div className="font-medium text-base text-[#1A1A1A]">
                    {option.level}
                  </div>
                  <div className="text-sm text-[#707070] mt-1">
                    {option.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 底部按钮 */}
      <div className="absolute bottom-0 left-0 right-0 px-6 py-6 bg-white border-t border-[#E8E8E8]">
        <button
          onClick={() => setStep(Math.min(step + 1, totalSteps))}
          className="w-full h-12 bg-[#1A1A1A] text-white rounded-full text-base font-medium tracking-[0.2px] transition-all duration-150 hover:bg-[#000000] active:scale-[0.98]"
        >
          {step === totalSteps ? '生成学习计划' : '继续'}
        </button>
      </div>
    </div>
  );
};

// 页面 3: 学习日志记录页
const DailyJournalScreen = () => {
  const [activeTab, setActiveTab] = useState('text');

  return (
    <div className="w-[375px] h-[812px] bg-white rounded-[32px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden flex-shrink-0">
      {/* iPhone 状态栏 */}
      <div className="h-11 bg-white flex items-center justify-center">
        <div className="w-[120px] h-[20px] bg-[#1A1A1A] rounded-full"></div>
      </div>

      {/* 顶部标题栏 */}
      <div className="px-6 py-4 border-b border-[#E8E8E8]">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-xl font-semibold text-[#1A1A1A]">
              今日学习
            </h2>
            <p className="text-sm text-[#707070] mt-1">
              2025年10月8日 星期三
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-[#E5FFD9] rounded-lg">
            <Timer className="w-4 h-4 text-[#1A1A1A]" />
            <span className="text-sm font-medium text-[#1A1A1A]">
              2h 15m
            </span>
          </div>
        </div>

        {/* 目标标签 */}
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-[#F8F9FA] rounded-full text-xs font-semibold text-[#1A1A1A] uppercase tracking-[0.5px]">
            学习 React 开发
          </span>
        </div>
      </div>

      {/* 日志内容区域 */}
      <div className="h-[calc(100%-280px)] overflow-y-auto px-6 py-4 space-y-4">
        {/* 文字记录卡片 */}
        <div className="bg-white border border-[#F0F0F0] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#707070]" />
              <span className="text-xs text-[#9E9E9E]">14:30</span>
            </div>
          </div>
          <p className="text-base text-[#1A1A1A] leading-relaxed">
            今天学习了 React Hooks 的使用，特别是 useState 和 useEffect 的应用场景。通过实际项目练习，理解了组件生命周期的概念。
          </p>
        </div>

        {/* 待办事项卡片 */}
        <div className="bg-white border border-[#F0F0F0] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#707070]" />
              <span className="text-xs text-[#9E9E9E]">15:45</span>
            </div>
            <span className="text-xs font-medium text-[#4CAF50]">3/5 完成</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-[#4CAF50] rounded-md flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm text-[#707070] line-through">完成 Hooks 教程阅读</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-[#4CAF50] rounded-md flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm text-[#707070] line-through">实践 useState 示例</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-[#4CAF50] rounded-md flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm text-[#707070] line-through">实践 useEffect 示例</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-[#E8E8E8] rounded-md flex-shrink-0"></div>
              <span className="text-sm text-[#1A1A1A]">构建一个计数器组件</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-[#E8E8E8] rounded-md flex-shrink-0"></div>
              <span className="text-sm text-[#1A1A1A]">总结今日学习笔记</span>
            </div>
          </div>
        </div>

        {/* 链接卡片 */}
        <div className="bg-white border border-[#F0F0F0] rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <div className="p-4 pb-3">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <Link className="w-4 h-4 text-[#707070]" />
                <span className="text-xs text-[#9E9E9E]">16:20</span>
              </div>
            </div>
          </div>
          <div className="bg-[#F8F9FA] px-4 py-3 border-t border-[#E8E8E8]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#E8E8E8] rounded-lg flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1A1A1A] truncate">
                  React Hooks 官方文档
                </p>
                <p className="text-xs text-[#707070] truncate">
                  react.dev/reference/react
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部输入工具栏 */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#E8E8E8]">
        {/* 输入模式选择 */}
        <div className="flex items-center justify-around py-3 px-6 border-b border-[#E8E8E8]">
          <button
            onClick={() => setActiveTab('text')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'text' ? 'text-[#1A1A1A]' : 'text-[#9E9E9E]'}`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] font-medium">文字</span>
          </button>
          <button
            onClick={() => setActiveTab('image')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'image' ? 'text-[#1A1A1A]' : 'text-[#9E9E9E]'}`}
          >
            <Image className="w-5 h-5" />
            <span className="text-[10px] font-medium">图片</span>
          </button>
          <button
            onClick={() => setActiveTab('voice')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'voice' ? 'text-[#1A1A1A]' : 'text-[#9E9E9E]'}`}
          >
            <Mic className="w-5 h-5" />
            <span className="text-[10px] font-medium">语音</span>
          </button>
          <button
            onClick={() => setActiveTab('link')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'link' ? 'text-[#1A1A1A]' : 'text-[#9E9E9E]'}`}
          >
            <Link className="w-5 h-5" />
            <span className="text-[10px] font-medium">链接</span>
          </button>
          <button
            onClick={() => setActiveTab('todo')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'todo' ? 'text-[#1A1A1A]' : 'text-[#9E9E9E]'}`}
          >
            <CheckSquare className="w-5 h-5" />
            <span className="text-[10px] font-medium">待办</span>
          </button>
        </div>

        {/* 快速操作按钮 */}
        <div className="px-6 py-4">
          <button className="w-full h-12 bg-[#7FFF00] text-[#1A1A1A] rounded-full text-base font-medium tracking-[0.2px] transition-all duration-150 hover:bg-[#6FEE00] active:scale-[0.98] flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(127,255,0,0.3)]">
            <Plus className="w-5 h-5" />
            添加记录
          </button>
        </div>
      </div>
    </div>
  );
};

export default UXDesignShowcase;
