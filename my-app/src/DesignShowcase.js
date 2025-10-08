import React from 'react';
import {
  Heart, Star, Zap, Home, Plus, Map, BarChart3,
  Mic, Camera, Link as LinkIcon, CheckSquare,
  Target, Clock, TrendingUp, Award, Flame,
  Edit3, Image, FileText, ChevronRight, Settings,
  Brain, Sparkles, MessageCircle, CheckCircle, AlertCircle
} from 'lucide-react';

const PhoneFrame = ({ children, title }) => (
  <div className="flex flex-col items-center mb-8">
    <h3 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wide">{title}</h3>
    <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-soft-lg" style={{ width: '375px', height: '812px' }}>
      {/* Notch */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-gray-900 h-7 w-40 rounded-b-3xl z-10"></div>
      {/* Screen */}
      <div className="bg-[#F8F7F4] rounded-5xl h-full overflow-hidden relative">
        <div className="absolute inset-0 overflow-y-auto scrollbar-hide">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const DesignShowcase = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <div className="max-w-full">
        <h1 className="text-4xl font-bold text-[#1A1A2E] mb-2 text-center">AI Goal Achievement Platform</h1>
        <p className="text-lg text-[#8A8A9D] mb-12 text-center">UI Design Variations</p>

        {/* Feature 1: Onboarding & Authentication */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#5B4FCF] mb-8">1. Onboarding & Authentication</h2>
          <div className="flex gap-8 overflow-x-auto pb-8">

            {/* Option 1: Minimalist Welcome */}
            <PhoneFrame title="方案 1: 简约风格">
              <div className="h-full flex flex-col justify-between p-8 pt-16">
                <div className="flex-1 flex flex-col justify-center items-center text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] rounded-full flex items-center justify-center mb-8">
                    <Target className="text-white" size={48} />
                  </div>
                  <h1 className="text-4xl font-bold text-[#1A1A2E] mb-4 leading-tight">目标达成<br/>从这里开始</h1>
                  <p className="text-lg text-[#8A8A9D] mb-8 max-w-xs">AI 智能教练，适应你的学习方式</p>
                </div>
                <div className="space-y-3">
                  <button className="w-full h-14 bg-[#5B4FCF] text-white rounded-2xl font-semibold text-lg shadow-glow hover:shadow-glow-lg active:scale-95 transition-all">
                    开始使用
                  </button>
                  <button className="w-full h-14 border-2 border-[#5B4FCF] text-[#5B4FCF] rounded-2xl font-semibold text-lg active:scale-95 transition-all hover:bg-[#5B4FCF]/5">
                    登录账号
                  </button>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 2: Feature Highlights */}
            <PhoneFrame title="方案 2: 功能特性">
              <div className="h-full flex flex-col p-8 pt-16">
                <div className="text-center mb-8">
                  <div className="inline-flex w-20 h-20 bg-[#5B4FCF] rounded-3xl items-center justify-center mb-4">
                    <Sparkles className="text-white" size={40} />
                  </div>
                  <h1 className="text-3xl font-bold text-[#1A1A2E] mb-2">AI 目标教练</h1>
                  <p className="text-base text-[#8A8A9D]">将雄心转化为成就</p>
                </div>

                <div className="flex-1 space-y-5">
                  <div className="bg-white rounded-3xl p-5 shadow-soft border border-gray-100">
                    <div className="w-12 h-12 bg-[#E6FFF8] rounded-2xl flex items-center justify-center mb-3">
                      <Brain className="text-[#00C896]" size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1A1A2E] mb-1">智能规划</h3>
                    <p className="text-sm text-[#8A8A9D]">AI 创建个性化路线图</p>
                  </div>

                  <div className="bg-white rounded-3xl p-5 shadow-soft border border-gray-100">
                    <div className="w-12 h-12 bg-[#FFF5E6] rounded-2xl flex items-center justify-center mb-3">
                      <TrendingUp className="text-[#FFB84D]" size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1A1A2E] mb-1">跟踪进度</h3>
                    <p className="text-sm text-[#8A8A9D]">多模态记录，轻松简单</p>
                  </div>

                  <div className="bg-white rounded-3xl p-5 shadow-soft border border-gray-100">
                    <div className="w-12 h-12 bg-[#FFE6E6] rounded-2xl flex items-center justify-center mb-3">
                      <MessageCircle className="text-[#FF6B6B]" size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1A1A2E] mb-1">获取洞察</h3>
                    <p className="text-sm text-[#8A8A9D]">自适应指导与反馈</p>
                  </div>
                </div>

                <button className="w-full h-14 bg-[#5B4FCF] text-white rounded-2xl font-semibold text-lg shadow-glow mt-6">
                  继续
                </button>
              </div>
            </PhoneFrame>

            {/* Option 3: Social Login Focus */}
            <PhoneFrame title="方案 3: 快速认证">
              <div className="h-full flex flex-col justify-between p-8 pt-16">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-[#1A1A2E] mb-3">欢迎</h1>
                  <p className="text-base text-[#8A8A9D] mb-8">今天开始实现你的目标</p>

                  <div className="w-32 h-32 mx-auto mb-8 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] rounded-full opacity-20 animate-pulse"></div>
                    <div className="absolute inset-4 bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] rounded-full flex items-center justify-center">
                      <Target className="text-white" size={56} />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button className="w-full h-14 bg-white border border-gray-300 rounded-xl font-medium text-base flex items-center justify-center gap-3 shadow-soft active:scale-95 transition">
                    <div className="w-5 h-5 bg-gray-200 rounded"></div>
                    使用 Apple 继续
                  </button>

                  <button className="w-full h-14 bg-white border border-gray-300 rounded-xl font-medium text-base flex items-center justify-center gap-3 shadow-soft active:scale-95 transition">
                    <div className="w-5 h-5 bg-gray-200 rounded-full"></div>
                    使用 Google 继续
                  </button>

                  <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span className="text-sm text-[#8A8A9D]">或</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                  </div>

                  <button className="w-full h-14 bg-[#5B4FCF] text-white rounded-2xl font-semibold text-lg shadow-glow shadow-[#5B4FCF]/30">
                    使用邮箱注册
                  </button>

                  <p className="text-center text-sm text-[#8A8A9D] mt-4">
                    已有账号？<span className="text-[#5B4FCF] font-semibold">登录</span>
                  </p>
                </div>
              </div>
            </PhoneFrame>
          </div>
        </section>

        {/* Feature 2: Goal Creation & Context Gathering */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#5B4FCF] mb-8">2. Goal Creation & Context Gathering</h2>
          <div className="flex gap-8 overflow-x-auto pb-8">

            {/* Option 1: Conversational Form */}
            <PhoneFrame title="方案 1: 对话式">
              <div className="h-full flex flex-col p-6 pt-16">
                <div className="mb-6">
                  <button className="text-[#5B4FCF] text-sm font-medium">← 返回</button>
                  <h2 className="text-2xl font-bold text-[#1A1A2E] mt-4 mb-2">你的目标是什么？</h2>
                  <p className="text-base text-[#8A8A9D]">告诉我你想达成什么</p>
                </div>

                <div className="flex-1 space-y-6">
                  <div>
                    <label className="text-sm font-semibold text-[#1A1A2E] mb-2 block">我想要...</label>
                    <div className="relative">
                      <textarea
                        className="w-full h-32 bg-white border-2 border-[#8A8A9D] rounded-2xl p-4 text-base resize-none focus:border-[#5B4FCF] focus:ring-4 focus:ring-[#5B4FCF]/10 outline-none"
                        placeholder="例如：学习西班牙语到对话水平"
                      />
                      <button className="absolute bottom-3 right-3 w-10 h-10 bg-[#FF6B6B] rounded-full flex items-center justify-center">
                        <Mic className="text-white" size={20} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-[#1A1A2E] mb-2 block">什么时候完成？</label>
                    <input
                      type="text"
                      className="w-full h-14 bg-white border-2 border-[#8A8A9D] rounded-2xl px-4 text-base focus:border-[#5B4FCF] focus:ring-4 focus:ring-[#5B4FCF]/10 outline-none"
                      placeholder="例如：6 个月内"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-[#1A1A2E] mb-2 block">时间投入</label>
                    <input
                      type="text"
                      className="w-full h-14 bg-white border-2 border-[#8A8A9D] rounded-2xl px-4 text-base focus:border-[#5B4FCF] focus:ring-4 focus:ring-[#5B4FCF]/10 outline-none"
                      placeholder="例如：每天 30 分钟"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-[#1A1A2E] mb-2 block">当前水平</label>
                    <div className="flex gap-2">
                      <button className="flex-1 h-12 border-2 border-[#5B4FCF] bg-[#5B4FCF] text-white rounded-xl font-medium text-sm">初学者</button>
                      <button className="flex-1 h-12 border-2 border-gray-200 text-gray-600 rounded-xl font-medium text-sm">中级</button>
                      <button className="flex-1 h-12 border-2 border-gray-200 text-gray-600 rounded-xl font-medium text-sm">高级</button>
                    </div>
                  </div>
                </div>

                <button className="w-full h-14 bg-[#5B4FCF] text-white rounded-2xl font-semibold text-lg shadow-glow mt-6">
                  创建我的计划
                </button>
              </div>
            </PhoneFrame>

            {/* Option 2: Step-by-step wizard */}
            <PhoneFrame title="方案 2: 向导式">
              <div className="h-full flex flex-col p-6 pt-16">
                <div className="mb-6">
                  <div className="flex gap-1 mb-6">
                    <div className="h-1 flex-1 bg-[#5B4FCF] rounded-full"></div>
                    <div className="h-1 flex-1 bg-[#5B4FCF] rounded-full"></div>
                    <div className="h-1 flex-1 bg-gray-300 rounded-full"></div>
                    <div className="h-1 flex-1 bg-gray-300 rounded-full"></div>
                  </div>
                  <p className="text-sm text-[#5B4FCF] font-semibold mb-1">第 2 步，共 4 步</p>
                  <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2">时间投入</h2>
                  <p className="text-base text-[#8A8A9D]">你能投入多少时间？</p>
                </div>

                <div className="flex-1">
                  <div className="space-y-3">
                    <button className="w-full bg-white border-2 border-gray-200 rounded-3xl p-5 text-left hover:border-[#5B4FCF] transition">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-[#1A1A2E]">轻度节奏</span>
                        <Clock className="text-[#8A8A9D]" size={20} />
                      </div>
                      <p className="text-sm text-[#8A8A9D]">15-20 分钟/天</p>
                    </button>

                    <button className="w-full bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] rounded-3xl p-5 text-left shadow-glow">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-white">中度节奏</span>
                        <Clock className="text-white" size={20} />
                      </div>
                      <p className="text-sm text-white/90">30-45 分钟/天</p>
                      <div className="mt-3 flex items-center gap-2">
                        <CheckCircle className="text-white" size={16} />
                        <span className="text-xs text-white font-medium">推荐</span>
                      </div>
                    </button>

                    <button className="w-full bg-white border-2 border-gray-200 rounded-3xl p-5 text-left hover:border-[#5B4FCF] transition">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-[#1A1A2E]">强化节奏</span>
                        <Clock className="text-[#8A8A9D]" size={20} />
                      </div>
                      <p className="text-sm text-[#8A8A9D]">1-2 小时/天</p>
                    </button>

                    <button className="w-full bg-white border-2 border-gray-200 rounded-3xl p-5 text-left hover:border-[#5B4FCF] transition">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-[#1A1A2E]">自定义</span>
                        <Edit3 className="text-[#8A8A9D]" size={20} />
                      </div>
                      <p className="text-sm text-[#8A8A9D]">设置你自己的时间表</p>
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button className="flex-1 h-14 border-2 border-[#5B4FCF] text-[#5B4FCF] rounded-2xl font-semibold">
                    返回
                  </button>
                  <button className="flex-1 h-14 bg-[#5B4FCF] text-white rounded-2xl font-semibold shadow-glow">
                    继续
                  </button>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 3: Card-based selection */}
            <PhoneFrame title="方案 3: 卡片选择">
              <div className="h-full flex flex-col p-6 pt-16">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2">选择目标类型</h2>
                  <p className="text-base text-[#8A8A9D]">我们将为你定制计划</p>
                </div>

                <div className="flex-1 grid grid-cols-2 gap-3 content-start">
                  <button className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] rounded-3xl p-5 text-left shadow-glow aspect-square flex flex-col justify-between">
                    <Brain className="text-white" size={32} />
                    <div>
                      <h3 className="text-base font-bold text-white mb-1">学习</h3>
                      <p className="text-xs text-white/80">技能与知识</p>
                    </div>
                  </button>

                  <button className="bg-white border-2 border-gray-200 rounded-3xl p-5 text-left aspect-square flex flex-col justify-between hover:border-[#5B4FCF] transition">
                    <TrendingUp className="text-[#8A8A9D]" size={32} />
                    <div>
                      <h3 className="text-base font-bold text-[#1A1A2E] mb-1">职业</h3>
                      <p className="text-xs text-[#8A8A9D]">职业成长</p>
                    </div>
                  </button>

                  <button className="bg-white border-2 border-gray-200 rounded-3xl p-5 text-left aspect-square flex flex-col justify-between hover:border-[#5B4FCF] transition">
                    <Heart className="text-[#8A8A9D]" size={32} />
                    <div>
                      <h3 className="text-base font-bold text-[#1A1A2E] mb-1">健身</h3>
                      <p className="text-xs text-[#8A8A9D]">健康与养生</p>
                    </div>
                  </button>

                  <button className="bg-white border-2 border-gray-200 rounded-3xl p-5 text-left aspect-square flex flex-col justify-between hover:border-[#5B4FCF] transition">
                    <Sparkles className="text-[#8A8A9D]" size={32} />
                    <div>
                      <h3 className="text-base font-bold text-[#1A1A2E] mb-1">创意</h3>
                      <p className="text-xs text-[#8A8A9D]">艺术与爱好</p>
                    </div>
                  </button>

                  <button className="bg-white border-2 border-gray-200 rounded-3xl p-5 text-left aspect-square flex flex-col justify-between hover:border-[#5B4FCF] transition">
                    <Star className="text-[#8A8A9D]" size={32} />
                    <div>
                      <h3 className="text-base font-bold text-[#1A1A2E] mb-1">个人</h3>
                      <p className="text-xs text-[#8A8A9D]">生活目标</p>
                    </div>
                  </button>

                  <button className="bg-white border-2 border-gray-200 rounded-3xl p-5 text-left aspect-square flex flex-col justify-between hover:border-[#5B4FCF] transition">
                    <Zap className="text-[#8A8A9D]" size={32} />
                    <div>
                      <h3 className="text-base font-bold text-[#1A1A2E] mb-1">其他</h3>
                      <p className="text-xs text-[#8A8A9D]">自定义目标</p>
                    </div>
                  </button>
                </div>

                <button className="w-full h-14 bg-[#5B4FCF] text-white rounded-2xl font-semibold text-lg shadow-glow mt-6">
                  下一步
                </button>
              </div>
            </PhoneFrame>
          </div>
        </section>

        {/* Feature 3: AI Path Planning & Milestone Generation */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#5B4FCF] mb-8">3. AI Path Planning & Milestone Generation</h2>
          <div className="flex gap-8 overflow-x-auto pb-8">

            {/* Option 1: Timeline View */}
            <PhoneFrame title="Option 1: Timeline">
              <div className="h-full flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] p-6 pt-16 pb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="text-white" size={20} />
                    <span className="text-sm text-white/90 font-medium">AI Generated Plan</span>
                  </div>
                  <h1 className="text-2xl font-bold text-white mb-2">Learn Spanish</h1>
                  <p className="text-sm text-white/90">6 months • 30 min/day</p>
                </div>

                {/* Timeline */}
                <div className="flex-1 p-6 space-y-5">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-[#00C896] border-4 border-white shadow-glow flex items-center justify-center">
                        <CheckCircle className="text-white" size={20} />
                      </div>
                      <div className="w-0.5 h-full bg-[#00C896] my-1"></div>
                    </div>
                    <div className="flex-1 pb-3">
                      <div className="bg-white rounded-xl p-4 shadow-soft border-l-4 border-[#00C896]">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold text-[#00C896] uppercase tracking-wide">Completed</span>
                        </div>
                        <h3 className="text-base font-semibold text-[#1A1A2E] mb-1">Foundation</h3>
                        <p className="text-sm text-[#8A8A9D]">Basic grammar & 500 words</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-[#5B4FCF] border-4 border-white shadow-glow flex items-center justify-center animate-pulse">
                        <div className="w-3 h-3 rounded-full bg-white"></div>
                      </div>
                      <div className="w-0.5 h-full bg-gray-300 my-1"></div>
                    </div>
                    <div className="flex-1 pb-3">
                      <div className="bg-white rounded-xl p-4 shadow-soft border-l-4 border-[#5B4FCF]">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold text-[#5B4FCF] uppercase tracking-wide">In Progress</span>
                          <span className="text-xs text-[#8A8A9D]">60%</span>
                        </div>
                        <h3 className="text-base font-semibold text-[#1A1A2E] mb-1">Conversation Basics</h3>
                        <p className="text-sm text-[#8A8A9D] mb-3">Common phrases & listening</p>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-[#5B4FCF] rounded-full" style={{width: '60%'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                      </div>
                      <div className="w-0.5 h-full bg-gray-300 my-1"></div>
                    </div>
                    <div className="flex-1 pb-3">
                      <div className="bg-white rounded-xl p-4 shadow-soft opacity-75">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold text-[#8A8A9D] uppercase tracking-wide">Upcoming</span>
                        </div>
                        <h3 className="text-base font-semibold text-[#1A1A2E] mb-1">Grammar Deep Dive</h3>
                        <p className="text-sm text-[#8A8A9D]">Verb conjugations & tenses</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-xl p-4 shadow-soft opacity-75">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold text-[#8A8A9D] uppercase tracking-wide">Upcoming</span>
                        </div>
                        <h3 className="text-base font-semibold text-[#1A1A2E] mb-1">Fluency Practice</h3>
                        <p className="text-sm text-[#8A8A9D]">Speaking & comprehension</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom action */}
                <div className="p-6 pt-0">
                  <button className="w-full h-12 bg-white border-2 border-[#5B4FCF] text-[#5B4FCF] rounded-xl font-semibold text-base flex items-center justify-center gap-2">
                    <Settings size={20} />
                    Customize Plan
                  </button>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 2: Phase Cards */}
            <PhoneFrame title="Option 2: Phase Cards">
              <div className="h-full flex flex-col p-6 pt-16">
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="text-[#5B4FCF]" size={24} />
                    <span className="text-sm text-[#5B4FCF] font-semibold">AI GENERATED</span>
                  </div>
                  <h1 className="text-3xl font-bold text-[#1A1A2E] mb-2">Your Learning Path</h1>
                  <p className="text-base text-[#8A8A9D]">4 phases • Est. 6 months</p>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="bg-gradient-to-br from-[#00C896] to-[#4DFFCD] rounded-3xl p-5 shadow-glow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-xs font-bold text-white/90 mb-1">PHASE 1 • COMPLETE</div>
                        <h3 className="text-xl font-bold text-white">Foundation</h3>
                      </div>
                      <CheckCircle className="text-white" size={28} />
                    </div>
                    <p className="text-sm text-white/90 mb-3">Master basic grammar and 500 core vocabulary words</p>
                    <div className="flex items-center gap-2 text-xs text-white font-medium">
                      <Clock size={14} />
                      <span>6 weeks</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 shadow-glow border-2 border-[#5B4FCF]">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-xs font-bold text-[#5B4FCF] mb-1">PHASE 2 • ACTIVE</div>
                        <h3 className="text-xl font-bold text-[#1A1A2E]">Conversation</h3>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-[#5B4FCF] flex items-center justify-center">
                        <span className="text-sm font-bold text-white">60%</span>
                      </div>
                    </div>
                    <p className="text-sm text-[#8A8A9D] mb-3">Learn common phrases and improve listening skills</p>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#5B4FCF] rounded-full" style={{width: '60%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-[#5B4FCF]">60%</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#8A8A9D] font-medium">
                      <Clock size={14} />
                      <span>8 weeks • 4 weeks left</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 shadow-soft border border-gray-200">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-xs font-bold text-[#8A8A9D] mb-1">PHASE 3 • UPCOMING</div>
                        <h3 className="text-xl font-bold text-[#1A1A2E]">Grammar Mastery</h3>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-sm font-bold text-[#8A8A9D]">0%</span>
                      </div>
                    </div>
                    <p className="text-sm text-[#8A8A9D] mb-3">Deep dive into verb conjugations and complex tenses</p>
                    <div className="flex items-center gap-2 text-xs text-[#8A8A9D] font-medium">
                      <Clock size={14} />
                      <span>6 weeks</span>
                    </div>
                  </div>

                  <button className="w-full h-12 text-[#5B4FCF] font-semibold text-base flex items-center justify-center gap-2">
                    View Phase 4
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 3: Compact List with Progress */}
            <PhoneFrame title="Option 3: Compact">
              <div className="h-full flex flex-col">
                {/* Header with progress ring */}
                <div className="bg-white p-6 pt-16 pb-8 border-b">
                  <div className="flex items-center gap-5">
                    <div className="relative w-24 h-24">
                      <svg className="transform -rotate-90 w-24 h-24">
                        <circle cx="48" cy="48" r="40" stroke="#E5E5EA" strokeWidth="8" fill="none" />
                        <circle cx="48" cy="48" r="40" stroke="#5B4FCF" strokeWidth="8" fill="none"
                          strokeDasharray={`${2 * Math.PI * 40}`}
                          strokeDashoffset={`${2 * Math.PI * 40 * 0.6}`}
                          strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-[#1A1A2E]">40%</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h1 className="text-2xl font-bold text-[#1A1A2E] mb-1">Learn Spanish</h1>
                      <p className="text-sm text-[#8A8A9D] mb-2">2 of 5 milestones complete</p>
                      <div className="flex items-center gap-2">
                        <Flame className="text-[#FF6B6B]" size={16} />
                        <span className="text-sm font-semibold text-[#FF6B6B]">12 day streak</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Milestone list */}
                <div className="flex-1 p-6 space-y-3">
                  <div className="bg-[#E6FFF8] rounded-xl p-4 border-l-4 border-[#00C896]">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-base font-semibold text-[#1A1A2E]">Foundation Basics</h3>
                      <CheckCircle className="text-[#00C896]" size={20} />
                    </div>
                    <p className="text-sm text-[#8A8A9D] mb-2">Completed Jun 15</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-[#00C896] text-white text-xs font-bold rounded">DONE</span>
                      <span className="px-2 py-1 bg-white text-[#8A8A9D] text-xs font-medium rounded">6 weeks</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border-2 border-[#5B4FCF] shadow-soft">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-base font-semibold text-[#1A1A2E]">Conversation Skills</h3>
                      <div className="w-8 h-8 rounded-full bg-[#5B4FCF] flex items-center justify-center">
                        <span className="text-xs font-bold text-white">60%</span>
                      </div>
                    </div>
                    <p className="text-sm text-[#8A8A9D] mb-3">Est. complete Aug 10</p>
                    <div className="h-1.5 bg-gray-200 rounded-full mb-3 overflow-hidden">
                      <div className="h-full bg-[#5B4FCF] rounded-full" style={{width: '60%'}}></div>
                    </div>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-[#5B4FCF] text-white text-xs font-bold rounded">ACTIVE</span>
                      <span className="px-2 py-1 bg-gray-100 text-[#8A8A9D] text-xs font-medium rounded">8 weeks</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-base font-semibold text-[#1A1A2E]">Grammar Deep Dive</h3>
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-[#8A8A9D]">0%</span>
                      </div>
                    </div>
                    <p className="text-sm text-[#8A8A9D] mb-2">Starts Aug 11</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-gray-200 text-[#8A8A9D] text-xs font-bold rounded">UPCOMING</span>
                      <span className="px-2 py-1 bg-gray-100 text-[#8A8A9D] text-xs font-medium rounded">6 weeks</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-gray-200 opacity-60">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-base font-semibold text-[#1A1A2E]">Advanced Speaking</h3>
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-[#8A8A9D]">0%</span>
                      </div>
                    </div>
                    <p className="text-sm text-[#8A8A9D] mb-2">Starts Sep 22</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-gray-200 text-[#8A8A9D] text-xs font-bold rounded">UPCOMING</span>
                    </div>
                  </div>
                </div>

                {/* Bottom button */}
                <div className="p-6 pt-0">
                  <button className="w-full h-14 bg-[#5B4FCF] text-white rounded-2xl font-semibold text-lg shadow-glow">
                    Start Today's Session
                  </button>
                </div>
              </div>
            </PhoneFrame>
          </div>
        </section>

        {/* Feature 4: Daily Learning Log */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#5B4FCF] mb-8">4. Daily Learning Log</h2>
          <div className="flex gap-8 overflow-x-auto pb-8">

            {/* Option 1: Quick Entry with FAB */}
            <PhoneFrame title="Option 1: Quick Entry">
              <div className="h-full flex flex-col">
                {/* Header */}
                <div className="bg-white p-6 pt-16 border-b">
                  <div className="flex items-center justify-between mb-4">
                    <h1 className="text-2xl font-bold text-[#1A1A2E]">Today's Log</h1>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#FFE6E6] rounded-full">
                      <Flame className="text-[#FF6B6B]" size={16} />
                      <span className="text-sm font-bold text-[#FF6B6B]">12</span>
                    </div>
                  </div>
                  <p className="text-base text-[#8A8A9D]">Friday, Jun 28</p>
                </div>

                {/* Log entries */}
                <div className="flex-1 p-6 space-y-3">
                  <div className="bg-white rounded-xl p-4 shadow-soft border-l-4 border-[#5B4FCF]">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <FileText className="text-[#5B4FCF]" size={20} />
                        <span className="text-xs text-[#8A8A9D]">2:30 PM</span>
                      </div>
                      <span className="px-2 py-0.5 bg-[#F5F5F7] text-[#8A8A9D] text-xs font-medium rounded">15 min</span>
                    </div>
                    <p className="text-sm text-[#1A1A2E]">Practiced present tense conjugations for -ar verbs. Hablar, cantar, bailar all making sense now!</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-soft border-l-4 border-[#4DA8FF]">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Mic className="text-[#4DA8FF]" size={20} />
                        <span className="text-xs text-[#8A8A9D]">11:15 AM</span>
                      </div>
                      <span className="px-2 py-0.5 bg-[#F5F5F7] text-[#8A8A9D] text-xs font-medium rounded">20 min</span>
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex-1 h-8 bg-gray-100 rounded-lg flex items-center justify-center gap-2">
                        <div className="w-1 h-3 bg-[#4DA8FF] rounded"></div>
                        <div className="w-1 h-5 bg-[#4DA8FF] rounded"></div>
                        <div className="w-1 h-4 bg-[#4DA8FF] rounded"></div>
                        <div className="w-1 h-6 bg-[#4DA8FF] rounded"></div>
                        <div className="w-1 h-3 bg-[#4DA8FF] rounded"></div>
                      </div>
                      <span className="text-xs text-[#4DA8FF] font-medium">3:24</span>
                    </div>
                    <p className="text-sm text-[#1A1A2E]">Voice memo: Pronunciation practice</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-soft border-l-4 border-[#FF6B6B]">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Image className="text-[#FF6B6B]" size={20} />
                        <span className="text-xs text-[#8A8A9D]">9:00 AM</span>
                      </div>
                      <span className="px-2 py-0.5 bg-[#F5F5F7] text-[#8A8A9D] text-xs font-medium rounded">5 min</span>
                    </div>
                    <div className="w-full h-32 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mb-2 flex items-center justify-center">
                      <Camera className="text-gray-400" size={32} />
                    </div>
                    <p className="text-sm text-[#1A1A2E]">Whiteboard notes from today's lesson</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-soft border-l-4 border-[#FFB84D]">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <CheckSquare className="text-[#FFB84D]" size={20} />
                        <span className="text-xs text-[#8A8A9D]">8:30 AM</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="text-[#00C896]" size={18} />
                        <span className="text-sm text-[#8A8A9D] line-through">Review yesterday's vocabulary</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="text-[#00C896]" size={18} />
                        <span className="text-sm text-[#8A8A9D] line-through">Practice 10 new words</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2 border-gray-200"></div>
                        <span className="text-sm text-[#1A1A2E]">Watch Spanish podcast</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FAB */}
                <button className="absolute bottom-20 right-6 w-16 h-16 bg-[#5B4FCF] rounded-full shadow-2xl shadow-[#5B4FCF]/40 flex items-center justify-center hover:scale-105 transition">
                  <Plus className="text-white" size={32} />
                </button>

                {/* Bottom nav */}
                <div className="bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-around">
                  <button className="flex flex-col items-center gap-1">
                    <Home className="text-[#8A8A9D]" size={24} />
                    <span className="text-xs text-[#8A8A9D]">Home</span>
                  </button>
                  <button className="flex flex-col items-center gap-1">
                    <Edit3 className="text-[#5B4FCF]" size={24} />
                    <span className="text-xs text-[#5B4FCF] font-semibold">Log</span>
                    <div className="w-8 h-0.5 bg-[#5B4FCF] rounded-full -mt-1"></div>
                  </button>
                  <button className="flex flex-col items-center gap-1">
                    <Map className="text-[#8A8A9D]" size={24} />
                    <span className="text-xs text-[#8A8A9D]">Path</span>
                  </button>
                  <button className="flex flex-col items-center gap-1">
                    <BarChart3 className="text-[#8A8A9D]" size={24} />
                    <span className="text-xs text-[#8A8A9D]">Insights</span>
                  </button>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 2: Content Type Selection */}
            <PhoneFrame title="Option 2: Type Select">
              <div className="h-full flex flex-col p-6 pt-16">
                <div className="mb-6">
                  <button className="text-[#5B4FCF] text-sm font-medium">← Back</button>
                  <h1 className="text-2xl font-bold text-[#1A1A2E] mt-4 mb-1">Add to Log</h1>
                  <p className="text-base text-[#8A8A9D]">What did you work on?</p>
                </div>

                <div className="flex-1 space-y-3">
                  <button className="w-full bg-white border-2 border-gray-200 rounded-3xl p-5 flex items-center gap-4 hover:border-[#5B4FCF] transition shadow-soft">
                    <div className="w-12 h-12 bg-[#F0EDFF] rounded-xl flex items-center justify-center">
                      <FileText className="text-[#5B4FCF]" size={24} />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-base font-semibold text-[#1A1A2E] mb-0.5">Text Note</h3>
                      <p className="text-sm text-[#8A8A9D]">Write about what you learned</p>
                    </div>
                    <ChevronRight className="text-[#8A8A9D]" size={20} />
                  </button>

                  <button className="w-full bg-white border-2 border-gray-200 rounded-3xl p-5 flex items-center gap-4 hover:border-[#FF6B6B] transition shadow-soft">
                    <div className="w-12 h-12 bg-[#FFE6E6] rounded-xl flex items-center justify-center">
                      <Mic className="text-[#FF6B6B]" size={24} />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-base font-semibold text-[#1A1A2E] mb-0.5">Voice Memo</h3>
                      <p className="text-sm text-[#8A8A9D]">Record your thoughts</p>
                    </div>
                    <ChevronRight className="text-[#8A8A9D]" size={20} />
                  </button>

                  <button className="w-full bg-white border-2 border-gray-200 rounded-3xl p-5 flex items-center gap-4 hover:border-[#FF6B6B] transition shadow-soft">
                    <div className="w-12 h-12 bg-[#FFE6E6] rounded-xl flex items-center justify-center">
                      <Camera className="text-[#FF6B6B]" size={24} />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-base font-semibold text-[#1A1A2E] mb-0.5">Photo</h3>
                      <p className="text-sm text-[#8A8A9D]">Capture notes or progress</p>
                    </div>
                    <ChevronRight className="text-[#8A8A9D]" size={20} />
                  </button>

                  <button className="w-full bg-white border-2 border-gray-200 rounded-3xl p-5 flex items-center gap-4 hover:border-[#00C896] transition shadow-soft">
                    <div className="w-12 h-12 bg-[#E6FFF8] rounded-xl flex items-center justify-center">
                      <LinkIcon className="text-[#00C896]" size={24} />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-base font-semibold text-[#1A1A2E] mb-0.5">Link</h3>
                      <p className="text-sm text-[#8A8A9D]">Save a helpful resource</p>
                    </div>
                    <ChevronRight className="text-[#8A8A9D]" size={20} />
                  </button>

                  <button className="w-full bg-white border-2 border-gray-200 rounded-3xl p-5 flex items-center gap-4 hover:border-[#FFB84D] transition shadow-soft">
                    <div className="w-12 h-12 bg-[#FFF5E6] rounded-xl flex items-center justify-center">
                      <CheckSquare className="text-[#FFB84D]" size={24} />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-base font-semibold text-[#1A1A2E] mb-0.5">Todo List</h3>
                      <p className="text-sm text-[#8A8A9D]">Track action items</p>
                    </div>
                    <ChevronRight className="text-[#8A8A9D]" size={20} />
                  </button>

                  <div className="pt-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex-1 h-px bg-gray-300"></div>
                      <span className="text-xs text-[#8A8A9D] font-medium">OPTIONAL</span>
                      <div className="flex-1 h-px bg-gray-300"></div>
                    </div>

                    <div className="bg-[#F5F5F7] rounded-xl p-4">
                      <label className="text-xs font-semibold text-[#8A8A9D] mb-2 block uppercase">Time Spent</label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="0"
                          className="w-20 h-10 bg-white border border-gray-300 rounded-lg px-3 text-center font-semibold"
                        />
                        <span className="flex items-center text-sm text-[#8A8A9D]">hours</span>
                        <input
                          type="number"
                          placeholder="30"
                          className="w-20 h-10 bg-white border border-gray-300 rounded-lg px-3 text-center font-semibold"
                        />
                        <span className="flex items-center text-sm text-[#8A8A9D]">min</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 3: Inline Quick Add */}
            <PhoneFrame title="Option 3: Inline Add">
              <div className="h-full flex flex-col">
                <div className="bg-white p-6 pt-16 border-b">
                  <h1 className="text-2xl font-bold text-[#1A1A2E] mb-1">Log Progress</h1>
                  <p className="text-sm text-[#8A8A9D]">Friday, Jun 28</p>
                </div>

                <div className="flex-1 p-6">
                  {/* Quick add bar */}
                  <div className="bg-white rounded-2xl shadow-glow border-2 border-[#5B4FCF] p-4 mb-6">
                    <textarea
                      className="w-full bg-transparent text-base text-[#1A1A2E] resize-none outline-none mb-3"
                      placeholder="What did you work on today?"
                      rows="3"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-lg bg-[#F0EDFF] flex items-center justify-center">
                          <Mic className="text-[#5B4FCF]" size={20} />
                        </button>
                        <button className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Camera className="text-[#8A8A9D]" size={20} />
                        </button>
                        <button className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <LinkIcon className="text-[#8A8A9D]" size={20} />
                        </button>
                        <button className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Clock className="text-[#8A8A9D]" size={20} />
                        </button>
                      </div>
                      <button className="px-5 h-10 bg-[#5B4FCF] text-white rounded-lg font-semibold text-sm">
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Previous entries */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#5B4FCF] mt-2"></div>
                      <div className="flex-1">
                        <div className="bg-white rounded-xl p-4 shadow-soft">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-[#8A8A9D] font-medium">2:30 PM • 15 min</span>
                            <FileText className="text-[#5B4FCF]" size={16} />
                          </div>
                          <p className="text-sm text-[#1A1A2E]">Practiced present tense conjugations. Getting better!</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#4DA8FF] mt-2"></div>
                      <div className="flex-1">
                        <div className="bg-white rounded-xl p-4 shadow-soft">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-[#8A8A9D] font-medium">11:15 AM • 20 min</span>
                            <Mic className="text-[#4DA8FF]" size={16} />
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-8 bg-gray-100 rounded-lg flex items-center px-3 gap-1">
                              <div className="w-1 h-3 bg-[#4DA8FF] rounded"></div>
                              <div className="w-1 h-5 bg-[#4DA8FF] rounded"></div>
                              <div className="w-1 h-4 bg-[#4DA8FF] rounded"></div>
                              <div className="w-1 h-6 bg-[#4DA8FF] rounded"></div>
                            </div>
                            <span className="text-xs text-[#4DA8FF]">3:24</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#00C896] mt-2"></div>
                      <div className="flex-1">
                        <div className="bg-white rounded-xl p-4 shadow-soft">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-[#8A8A9D] font-medium">9:00 AM</span>
                            <LinkIcon className="text-[#00C896]" size={16} />
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-[#1A1A2E] mb-0.5">Spanish Grammar Guide</p>
                              <p className="text-xs text-[#8A8A9D]">spanishdict.com</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom summary */}
                <div className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] px-6 py-5">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <p className="text-sm opacity-90 mb-1">Total today</p>
                      <p className="text-2xl font-bold">55 minutes</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm opacity-90 mb-1">Entries</p>
                      <p className="text-2xl font-bold">3</p>
                    </div>
                  </div>
                </div>
              </div>
            </PhoneFrame>
          </div>
        </section>

        {/* Continue with remaining features... */}
        {/* Feature 5: Progress Tracking */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#5B4FCF] mb-8">5. Progress Tracking & Visualization</h2>
          <div className="flex gap-8 overflow-x-auto pb-8">

            {/* Option 1: Dashboard with Stats */}
            <PhoneFrame title="Option 1: Dashboard">
              <div className="h-full flex flex-col">
                <div className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] p-6 pt-16 pb-10">
                  <h1 className="text-2xl font-bold text-white mb-6">Progress</h1>
                  <div className="flex items-center justify-center">
                    <div className="relative w-36 h-36">
                      <svg className="transform -rotate-90 w-36 h-36">
                        <circle cx="72" cy="72" r="60" stroke="rgba(255,255,255,0.2)" strokeWidth="12" fill="none" />
                        <circle cx="72" cy="72" r="60" stroke="white" strokeWidth="12" fill="none"
                          strokeDasharray={`${2 * Math.PI * 60}`}
                          strokeDashoffset={`${2 * Math.PI * 60 * 0.6}`}
                          strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold text-white">40%</span>
                        <span className="text-sm text-white/80">Complete</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 p-6">
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-white rounded-2xl p-4 shadow-soft">
                      <div className="flex items-center gap-2 mb-2">
                        <Flame className="text-[#FF6B6B]" size={20} />
                        <span className="text-xs text-[#8A8A9D] font-semibold uppercase">Streak</span>
                      </div>
                      <p className="text-3xl font-bold text-[#1A1A2E]">12</p>
                      <p className="text-xs text-[#8A8A9D] mt-1">days</p>
                    </div>

                    <div className="bg-white rounded-2xl p-4 shadow-soft">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="text-[#5B4FCF]" size={20} />
                        <span className="text-xs text-[#8A8A9D] font-semibold uppercase">Time</span>
                      </div>
                      <p className="text-3xl font-bold text-[#1A1A2E]">24</p>
                      <p className="text-xs text-[#8A8A9D] mt-1">hours total</p>
                    </div>

                    <div className="bg-white rounded-2xl p-4 shadow-soft">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="text-[#00C896]" size={20} />
                        <span className="text-xs text-[#8A8A9D] font-semibold uppercase">Milestones</span>
                      </div>
                      <p className="text-3xl font-bold text-[#1A1A2E]">2/5</p>
                      <p className="text-xs text-[#8A8A9D] mt-1">completed</p>
                    </div>

                    <div className="bg-white rounded-2xl p-4 shadow-soft">
                      <div className="flex items-center gap-2 mb-2">
                        <Edit3 className="text-[#FFB84D]" size={20} />
                        <span className="text-xs text-[#8A8A9D] font-semibold uppercase">Entries</span>
                      </div>
                      <p className="text-3xl font-bold text-[#1A1A2E]">48</p>
                      <p className="text-xs text-[#8A8A9D] mt-1">log entries</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 shadow-soft">
                    <h3 className="text-base font-semibold text-[#1A1A2E] mb-4">Activity Heatmap</h3>
                    <div className="grid grid-cols-7 gap-2">
                      {[...Array(28)].map((_, i) => (
                        <div
                          key={i}
                          className="aspect-square rounded"
                          style={{
                            backgroundColor: i % 7 === 0 || i % 7 === 6 ? '#E5E5EA' :
                              i > 20 ? '#5B4FCF' :
                              i > 15 ? '#7B6EE8' :
                              i > 10 ? '#9B8EF8' : '#E5E5EA'
                          }}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-[#8A8A9D]">Less</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-4 bg-[#E5E5EA] rounded"></div>
                        <div className="w-4 h-4 bg-[#9B8EF8] rounded"></div>
                        <div className="w-4 h-4 bg-[#7B6EE8] rounded"></div>
                        <div className="w-4 h-4 bg-[#5B4FCF] rounded"></div>
                      </div>
                      <span className="text-xs text-[#8A8A9D]">More</span>
                    </div>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 2: Timeline Progress */}
            <PhoneFrame title="Option 2: Timeline">
              <div className="h-full flex flex-col p-6 pt-16">
                <div className="mb-6">
                  <h1 className="text-2xl font-bold text-[#1A1A2E] mb-2">Your Journey</h1>
                  <p className="text-base text-[#8A8A9D]">Learn Spanish</p>
                </div>

                <div className="flex-1">
                  {/* Progress header */}
                  <div className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] rounded-2xl p-6 mb-6 shadow-glow">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-white/80 mb-1">Overall Progress</p>
                        <p className="text-3xl font-bold text-white">40%</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1.5">
                          <Flame className="text-white" size={16} />
                          <span className="text-sm font-bold text-white">12 days</span>
                        </div>
                        <span className="text-xs text-white/70">Started Jun 1</span>
                      </div>
                    </div>
                    <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white rounded-full" style={{width: '40%'}}></div>
                    </div>
                  </div>

                  {/* Weekly breakdown */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#8A8A9D] uppercase tracking-wide">Weekly Activity</h3>

                    <div className="bg-white rounded-xl p-4 shadow-soft">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-[#1A1A2E]">This Week</span>
                        <span className="text-sm text-[#00C896] font-semibold">5h 30m</span>
                      </div>
                      <div className="space-y-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                          <div key={day} className="flex items-center gap-3">
                            <span className="w-8 text-xs text-[#8A8A9D] font-medium">{day}</span>
                            <div className="flex-1 h-6 bg-gray-100 rounded-lg overflow-hidden relative">
                              {idx < 5 && (
                                <div
                                  className="h-full bg-gradient-to-r from-[#5B4FCF] to-[#7B6EE8] rounded-lg"
                                  style={{width: `${[80, 60, 90, 70, 100][idx]}%`}}
                                />
                              )}
                            </div>
                            <span className="w-12 text-xs text-[#1A1A2E] font-semibold text-right">
                              {idx < 5 ? ['48m', '35m', '65m', '42m', '75m'][idx] : '-'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-soft">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-[#1A1A2E]">Last Week</span>
                        <span className="text-sm text-[#8A8A9D] font-semibold">4h 15m</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gray-300 rounded-full" style={{width: '70%'}}></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-[#F0EDFF] rounded-xl p-3">
                        <p className="text-xs text-[#5B4FCF] font-semibold mb-1">Avg/Day</p>
                        <p className="text-lg font-bold text-[#1A1A2E]">35m</p>
                      </div>
                      <div className="bg-[#E6FFF8] rounded-xl p-3">
                        <p className="text-xs text-[#00C896] font-semibold mb-1">Best Day</p>
                        <p className="text-lg font-bold text-[#1A1A2E]">75m</p>
                      </div>
                      <div className="bg-[#FFE6E6] rounded-xl p-3">
                        <p className="text-xs text-[#FF6B6B] font-semibold mb-1">Streak</p>
                        <p className="text-lg font-bold text-[#1A1A2E]">12d</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 3: Goal Overview */}
            <PhoneFrame title="Option 3: Overview">
              <div className="h-full flex flex-col">
                <div className="p-6 pt-16 bg-white border-b">
                  <h1 className="text-2xl font-bold text-[#1A1A2E] mb-1">My Goals</h1>
                  <p className="text-sm text-[#8A8A9D]">Track your progress</p>
                </div>

                <div className="flex-1 p-6 space-y-4">
                  {/* Active goal card */}
                  <div className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] rounded-3xl p-5 shadow-glow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-white/20 text-white text-xs font-bold rounded">ACTIVE</span>
                          <div className="flex items-center gap-1">
                            <Flame className="text-white" size={14} />
                            <span className="text-xs text-white font-semibold">12</span>
                          </div>
                        </div>
                        <h2 className="text-xl font-bold text-white mb-1">Learn Spanish</h2>
                        <p className="text-sm text-white/80">Conversational level</p>
                      </div>
                      <div className="w-16 h-16 relative">
                        <svg className="transform -rotate-90 w-16 h-16">
                          <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.3)" strokeWidth="6" fill="none" />
                          <circle cx="32" cy="32" r="28" stroke="white" strokeWidth="6" fill="none"
                            strokeDasharray={`${2 * Math.PI * 28}`}
                            strokeDashoffset={`${2 * Math.PI * 28 * 0.6}`}
                            strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-bold text-white">40%</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white/10 rounded-lg p-2.5">
                        <p className="text-xs text-white/70 mb-1">Time</p>
                        <p className="text-sm font-bold text-white">24h</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-2.5">
                        <p className="text-xs text-white/70 mb-1">Milestones</p>
                        <p className="text-sm font-bold text-white">2/5</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-2.5">
                        <p className="text-xs text-white/70 mb-1">Logs</p>
                        <p className="text-sm font-bold text-white">48</p>
                      </div>
                    </div>

                    <button className="w-full mt-4 h-10 bg-white text-[#5B4FCF] rounded-lg font-semibold text-sm">
                      View Details
                    </button>
                  </div>

                  {/* Other goals */}
                  <div className="bg-white rounded-3xl p-5 shadow-soft border border-gray-200">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-gray-100 text-[#8A8A9D] text-xs font-bold rounded">PAUSED</span>
                        </div>
                        <h3 className="text-lg font-bold text-[#1A1A2E] mb-1">Guitar Mastery</h3>
                        <p className="text-sm text-[#8A8A9D]">Play 10 songs</p>
                      </div>
                      <div className="w-14 h-14 relative">
                        <svg className="transform -rotate-90 w-14 h-14">
                          <circle cx="28" cy="28" r="24" stroke="#E5E5EA" strokeWidth="5" fill="none" />
                          <circle cx="28" cy="28" r="24" stroke="#8A8A9D" strokeWidth="5" fill="none"
                            strokeDasharray={`${2 * Math.PI * 24}`}
                            strokeDashoffset={`${2 * Math.PI * 24 * 0.8}`}
                            strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-bold text-[#8A8A9D]">20%</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 text-xs text-[#8A8A9D]">
                      <span>12 days ago</span>
                      <span>•</span>
                      <span>8h logged</span>
                    </div>
                  </div>

                  <button className="w-full h-14 border-2 border-dashed border-gray-300 rounded-2xl text-[#8A8A9D] font-semibold flex items-center justify-center gap-2 hover:border-[#5B4FCF] hover:text-[#5B4FCF] transition">
                    <Plus size={20} />
                    Add New Goal
                  </button>
                </div>
              </div>
            </PhoneFrame>
          </div>
        </section>

        {/* Feature 6: AI-Powered Summaries */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#5B4FCF] mb-8">6. AI-Powered Summaries & Guidance</h2>
          <div className="flex gap-8 overflow-x-auto pb-8">

            {/* Option 1: Chat-like Insights */}
            <PhoneFrame title="Option 1: Conversational">
              <div className="h-full flex flex-col">
                <div className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] p-6 pt-16">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Sparkles className="text-white" size={24} />
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-white">AI Coach</h1>
                      <p className="text-sm text-white/80">Your weekly summary</p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 p-6 space-y-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-[#5B4FCF] rounded-full flex items-center justify-center flex-shrink-0">
                      <Brain className="text-white" size={16} />
                    </div>
                    <div className="flex-1 bg-white rounded-2xl rounded-tl-sm p-4 shadow-soft">
                      <p className="text-sm text-[#1A1A2E] leading-relaxed">
                        Great week! You logged <span className="font-semibold text-[#5B4FCF]">5 hours 30 minutes</span> across 5 days. Your consistency is building a strong foundation. 🎉
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-[#5B4FCF] rounded-full flex items-center justify-center flex-shrink-0">
                      <Brain className="text-white" size={16} />
                    </div>
                    <div className="flex-1 bg-white rounded-2xl rounded-tl-sm p-4 shadow-soft">
                      <p className="text-sm text-[#1A1A2E] leading-relaxed mb-3">
                        I noticed you're most productive in the <span className="font-semibold text-[#5B4FCF]">mornings (9-11 AM)</span>. You've completed 75% of your practice during this time.
                      </p>
                      <div className="bg-[#F0EDFF] rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="text-[#5B4FCF]" size={16} />
                          <span className="text-xs font-semibold text-[#5B4FCF] uppercase">Suggestion</span>
                        </div>
                        <p className="text-sm text-[#1A1A2E]">Try scheduling your most challenging exercises in the morning when you're freshest.</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-[#5B4FCF] rounded-full flex items-center justify-center flex-shrink-0">
                      <Brain className="text-white" size={16} />
                    </div>
                    <div className="flex-1 bg-white rounded-2xl rounded-tl-sm p-4 shadow-soft">
                      <p className="text-sm text-[#1A1A2E] leading-relaxed mb-3">
                        You're <span className="font-semibold text-[#00C896]">ahead of schedule</span> on Milestone 2 by 3 days! At this pace, you could complete your goal 2 weeks early.
                      </p>
                      <div className="flex gap-2">
                        <button className="flex-1 h-9 bg-[#5B4FCF] text-white rounded-lg text-sm font-semibold">
                          Adjust Plan
                        </button>
                        <button className="flex-1 h-9 border-2 border-[#5B4FCF] text-[#5B4FCF] rounded-lg text-sm font-semibold">
                          Keep Pace
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-[#5B4FCF] rounded-full flex items-center justify-center flex-shrink-0">
                      <Brain className="text-white" size={16} />
                    </div>
                    <div className="flex-1 bg-white rounded-2xl rounded-tl-sm p-4 shadow-soft">
                      <p className="text-sm text-[#1A1A2E] leading-relaxed">
                        This week's focus: <span className="font-semibold text-[#5B4FCF]">Verb conjugations</span>. You've practiced this 12 times. Ready to move to past tense?
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button className="w-full h-12 border-2 border-[#5B4FCF] text-[#5B4FCF] rounded-2xl font-semibold flex items-center justify-center gap-2">
                    <MessageCircle size={20} />
                    Ask AI Coach
                  </button>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 2: Dashboard Cards */}
            <PhoneFrame title="Option 2: Card Insights">
              <div className="h-full flex flex-col p-6 pt-16">
                <div className="mb-6">
                  <h1 className="text-2xl font-bold text-[#1A1A2E] mb-2">Weekly Insights</h1>
                  <p className="text-base text-[#8A8A9D]">Jun 22 - Jun 28</p>
                </div>

                <div className="flex-1 space-y-4">
                  {/* Summary card */}
                  <div className="bg-gradient-to-br from-[#00C896] to-[#4DFFCD] rounded-3xl p-5 shadow-glow">
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="text-white" size={24} />
                      <span className="text-sm font-bold text-white uppercase tracking-wide">Great Week!</span>
                    </div>
                    <p className="text-2xl font-bold text-white mb-1">5h 30m logged</p>
                    <p className="text-sm text-white/90">5 active days • 12 day streak 🔥</p>
                  </div>

                  {/* Pattern insight */}
                  <div className="bg-white rounded-3xl p-5 shadow-soft border-l-4 border-[#5B4FCF]">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-[#F0EDFF] rounded-xl flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="text-[#5B4FCF]" size={20} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-[#1A1A2E] mb-1">Peak Performance</h3>
                        <p className="text-sm text-[#8A8A9D]">You're most productive <span className="font-semibold text-[#1A1A2E]">9-11 AM</span></p>
                      </div>
                    </div>
                    <div className="flex gap-1 h-20">
                      {[30, 45, 75, 90, 65, 40, 25, 20, 15, 10, 5, 5].map((height, i) => (
                        <div key={i} className="flex-1 flex items-end">
                          <div
                            className="w-full bg-[#5B4FCF] rounded-t"
                            style={{height: `${height}%`, opacity: height > 60 ? 1 : 0.3}}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-[#8A8A9D]">
                      <span>6AM</span>
                      <span>12PM</span>
                      <span>6PM</span>
                    </div>
                  </div>

                  {/* Pace card */}
                  <div className="bg-white rounded-3xl p-5 shadow-soft border-l-4 border-[#00C896]">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#E6FFF8] rounded-xl flex items-center justify-center flex-shrink-0">
                        <Target className="text-[#00C896]" size={20} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-[#1A1A2E] mb-1">Ahead of Schedule</h3>
                        <p className="text-sm text-[#8A8A9D] mb-3">You're 3 days ahead on Milestone 2</p>
                        <div className="bg-[#E6FFF8] rounded-lg p-3">
                          <p className="text-sm text-[#1A1A2E]"><span className="font-semibold">Tip:</span> At this pace, you'll finish 2 weeks early. Want to add more advanced content?</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content preference */}
                  <div className="bg-white rounded-3xl p-5 shadow-soft border-l-4 border-[#FFB84D]">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#FFF5E6] rounded-xl flex items-center justify-center flex-shrink-0">
                        <BarChart3 className="text-[#FFB84D]" size={20} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-[#1A1A2E] mb-3">Learning Mix</h3>
                        <div className="space-y-2">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm text-[#8A8A9D]">Text notes</span>
                              <span className="text-sm font-semibold text-[#1A1A2E]">60%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-[#5B4FCF] rounded-full" style={{width: '60%'}}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm text-[#8A8A9D]">Voice practice</span>
                              <span className="text-sm font-semibold text-[#1A1A2E]">30%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-[#4DA8FF] rounded-full" style={{width: '30%'}}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm text-[#8A8A9D]">Resources</span>
                              <span className="text-sm font-semibold text-[#1A1A2E]">10%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-[#00C896] rounded-full" style={{width: '10%'}}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 3: Notification Style */}
            <PhoneFrame title="Option 3: Feed Style">
              <div className="h-full flex flex-col">
                <div className="bg-white p-6 pt-16 border-b">
                  <h1 className="text-2xl font-bold text-[#1A1A2E] mb-1">AI Insights</h1>
                  <p className="text-sm text-[#8A8A9D]">Personalized for you</p>
                </div>

                <div className="flex-1 p-6 space-y-3">
                  <div className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] rounded-3xl p-5 shadow-soft">
                    <div className="flex items-start gap-3 mb-3">
                      <Sparkles className="text-white flex-shrink-0" size={24} />
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-white mb-1">Daily Summary</h3>
                        <p className="text-sm text-white/90">Just now</p>
                      </div>
                    </div>
                    <p className="text-white mb-3">You've completed <span className="font-bold">75 minutes</span> today across 3 sessions. You're on track to hit your weekly goal! 🎯</p>
                    <button className="text-sm text-white font-semibold underline">View details →</button>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-soft">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 bg-[#E6FFF8] rounded-lg flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="text-[#00C896]" size={18} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-[#1A1A2E] mb-1">Milestone Achievement</h3>
                        <p className="text-xs text-[#8A8A9D] mb-2">2 hours ago</p>
                        <p className="text-sm text-[#1A1A2E]">Congratulations! You've completed <span className="font-semibold">Conversation Basics</span> ahead of schedule.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-soft">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 bg-[#F0EDFF] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Brain className="text-[#5B4FCF]" size={18} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-[#1A1A2E] mb-1">Learning Pattern</h3>
                        <p className="text-xs text-[#8A8A9D] mb-2">5 hours ago</p>
                        <p className="text-sm text-[#1A1A2E] mb-3">Your voice practice sessions average <span className="font-semibold">18 minutes</span> - perfect for retention!</p>
                        <div className="bg-[#F0EDFF] rounded-lg p-3">
                          <p className="text-xs text-[#5B4FCF]"><span className="font-semibold">Tip:</span> Keep sessions under 20 min for optimal focus.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-soft">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 bg-[#FFE6E6] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Flame className="text-[#FF6B6B]" size={18} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-[#1A1A2E] mb-1">Streak Milestone</h3>
                        <p className="text-xs text-[#8A8A9D] mb-2">Yesterday</p>
                        <p className="text-sm text-[#1A1A2E]">You've hit a <span className="font-semibold">12-day streak</span>! Consistency is key to mastery. Keep it up! 🔥</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-soft">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 bg-[#FFF5E6] rounded-lg flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="text-[#FFB84D]" size={18} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-[#1A1A2E] mb-1">Suggestion</h3>
                        <p className="text-xs text-[#8A8A9D] mb-2">2 days ago</p>
                        <p className="text-sm text-[#1A1A2E] mb-3">You haven't practiced verb conjugations in 3 days. A quick 10-minute review can help retention.</p>
                        <button className="h-8 px-4 bg-[#FFB84D] text-white rounded-lg text-sm font-semibold">
                          Start Practice
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </PhoneFrame>
          </div>
        </section>

        {/* Feature 7: Plan Adaptation */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#5B4FCF] mb-8">7. Plan Adaptation & Evolution</h2>
          <div className="flex gap-8 overflow-x-auto pb-8">

            {/* Option 1: Adjustment Modal */}
            <PhoneFrame title="Option 1: Modal">
              <div className="h-full flex flex-col bg-black/60">
                <div className="flex-1 flex items-center justify-center p-6">
                  <div className="bg-white rounded-3xl p-6 w-full max-w-sm">
                    <div className="flex items-center justify-center mb-5">
                      <div className="w-16 h-16 bg-[#FFF5E6] rounded-full flex items-center justify-center">
                        <AlertCircle className="text-[#FFB84D]" size={32} />
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-[#1A1A2E] text-center mb-2">Plan Adjustment Suggested</h2>
                    <p className="text-sm text-[#8A8A9D] text-center mb-6">Based on your progress</p>

                    <div className="bg-[#F8F7F4] rounded-2xl p-4 mb-5">
                      <div className="flex items-start gap-3 mb-4">
                        <Brain className="text-[#5B4FCF] flex-shrink-0" size={20} />
                        <p className="text-sm text-[#1A1A2E]">
                          You're <span className="font-semibold text-[#00C896]">3 days ahead</span> of schedule on Milestone 2. I recommend adjusting your plan to add more advanced content.
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="bg-white rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle className="text-[#00C896]" size={16} />
                            <span className="text-xs font-semibold text-[#00C896]">RECOMMENDED</span>
                          </div>
                          <h4 className="text-sm font-semibold text-[#1A1A2E] mb-1">Add Advanced Topics</h4>
                          <p className="text-xs text-[#8A8A9D]">Include subjunctive mood and advanced vocabulary (adds 2 weeks)</p>
                        </div>

                        <div className="bg-white rounded-xl p-3 opacity-75">
                          <h4 className="text-sm font-semibold text-[#1A1A2E] mb-1">Keep Current Pace</h4>
                          <p className="text-xs text-[#8A8A9D]">Finish 2 weeks early with current content</p>
                        </div>

                        <div className="bg-white rounded-xl p-3 opacity-75">
                          <h4 className="text-sm font-semibold text-[#1A1A2E] mb-1">Reduce Daily Time</h4>
                          <p className="text-xs text-[#8A8A9D]">Drop to 20 min/day, finish on original date</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button className="flex-1 h-12 border-2 border-gray-200 text-[#8A8A9D] rounded-xl font-semibold">
                        Dismiss
                      </button>
                      <button className="flex-1 h-12 bg-[#5B4FCF] text-white rounded-xl font-semibold shadow-glow">
                        Apply Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 2: Inline Banner */}
            <PhoneFrame title="Option 2: Banner">
              <div className="h-full flex flex-col">
                <div className="bg-gradient-to-br from-[#5B4FCF] to-[#7B6EE8] p-6 pt-16">
                  <h1 className="text-2xl font-bold text-white mb-2">Learning Path</h1>
                  <p className="text-sm text-white/80">Learn Spanish</p>
                </div>

                <div className="flex-1 p-6">
                  {/* Adjustment banner */}
                  <div className="bg-gradient-to-br from-[#FFB84D] to-[#FFA726] rounded-3xl p-5 mb-6 shadow-glow">
                    <div className="flex items-start gap-3 mb-4">
                      <Sparkles className="text-white flex-shrink-0" size={24} />
                      <div>
                        <h3 className="text-base font-bold text-white mb-1">Plan Update Available</h3>
                        <p className="text-sm text-white/90">You're ahead of schedule!</p>
                      </div>
                    </div>
                    <p className="text-sm text-white mb-4">
                      You've completed Milestone 2 three days early. Would you like to adjust your learning path?
                    </p>
                    <button className="w-full h-10 bg-white text-[#FFB84D] rounded-lg font-semibold text-sm shadow-soft">
                      Review Options
                    </button>
                  </div>

                  {/* Current milestones */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-[#8A8A9D] uppercase tracking-wide">Current Milestones</h3>

                    <div className="bg-[#E6FFF8] rounded-xl p-4 border-l-4 border-[#00C896]">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-base font-semibold text-[#1A1A2E]">Conversation Basics</h4>
                        <CheckCircle className="text-[#00C896]" size={20} />
                      </div>
                      <p className="text-sm text-[#8A8A9D] mb-2">Completed 3 days early</p>
                      <div className="flex gap-2">
                        <span className="px-2 py-1 bg-[#00C896] text-white text-xs font-bold rounded">COMPLETE</span>
                        <span className="px-2 py-1 bg-white text-[#00C896] text-xs font-semibold rounded">AHEAD</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-soft border border-gray-200">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-base font-semibold text-[#1A1A2E]">Grammar Deep Dive</h4>
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <span className="text-xs font-bold text-[#8A8A9D]">0%</span>
                        </div>
                      </div>
                      <p className="text-sm text-[#8A8A9D] mb-2">Starting early - Aug 8</p>
                      <div className="flex gap-2">
                        <span className="px-2 py-1 bg-gray-200 text-[#8A8A9D] text-xs font-bold rounded">UPCOMING</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-soft border border-gray-200 opacity-60">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-base font-semibold text-[#1A1A2E]">Advanced Speaking</h4>
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <span className="text-xs font-bold text-[#8A8A9D]">0%</span>
                        </div>
                      </div>
                      <p className="text-sm text-[#8A8A9D] mb-2">Sep 19</p>
                      <div className="flex gap-2">
                        <span className="px-2 py-1 bg-gray-200 text-[#8A8A9D] text-xs font-bold rounded">UPCOMING</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 bg-[#F8F7F4] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="text-[#5B4FCF]" size={18} />
                      <span className="text-xs font-semibold text-[#5B4FCF] uppercase">AI Insight</span>
                    </div>
                    <p className="text-sm text-[#1A1A2E]">
                      At your current pace, you'll complete all milestones <span className="font-semibold">2 weeks early</span>. Consider adding advanced content to maximize learning.
                    </p>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            {/* Option 3: Comparison View */}
            <PhoneFrame title="Option 3: Compare">
              <div className="h-full flex flex-col p-6 pt-16">
                <div className="mb-6">
                  <button className="text-[#5B4FCF] text-sm font-medium mb-4">← Back</button>
                  <h1 className="text-2xl font-bold text-[#1A1A2E] mb-2">Adjust Your Plan</h1>
                  <p className="text-base text-[#8A8A9D]">Choose how to proceed</p>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="bg-[#F0EDFF] rounded-3xl p-5 border-2 border-[#5B4FCF] shadow-soft">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 bg-[#5B4FCF] rounded-full flex items-center justify-center">
                        <CheckCircle className="text-white" size={14} />
                      </div>
                      <span className="text-xs font-bold text-[#5B4FCF] uppercase tracking-wide">Recommended</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Enhanced Plan</h3>
                    <p className="text-sm text-[#8A8A9D] mb-4">Add advanced content to match your pace</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="text-[#00C896] flex-shrink-0" size={16} />
                        <span className="text-sm text-[#1A1A2E]">3 new advanced milestones</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="text-[#00C896] flex-shrink-0" size={16} />
                        <span className="text-sm text-[#1A1A2E]">Subjunctive mood & idioms</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="text-[#00C896] flex-shrink-0" size={16} />
                        <span className="text-sm text-[#1A1A2E]">Complete in 6.5 months</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#8A8A9D]">Completion</span>
                        <span className="text-sm font-semibold text-[#1A1A2E]">Dec 15, 2025</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border-2 border-gray-200">
                    <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Current Plan</h3>
                    <p className="text-sm text-[#8A8A9D] mb-4">Finish early with current content</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 flex-shrink-0"></div>
                        <span className="text-sm text-[#1A1A2E]">2 remaining milestones</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 flex-shrink-0"></div>
                        <span className="text-sm text-[#1A1A2E]">Complete current curriculum</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 flex-shrink-0"></div>
                        <span className="text-sm text-[#1A1A2E]">Complete in 4.5 months</span>
                      </div>
                    </div>

                    <div className="bg-[#F8F7F4] rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#8A8A9D]">Completion</span>
                        <span className="text-sm font-semibold text-[#1A1A2E]">Nov 1, 2025</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border-2 border-gray-200">
                    <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Reduced Pace</h3>
                    <p className="text-sm text-[#8A8A9D] mb-4">Lower time commitment, same goal</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 flex-shrink-0"></div>
                        <span className="text-sm text-[#1A1A2E]">20 min/day instead of 30</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 flex-shrink-0"></div>
                        <span className="text-sm text-[#1A1A2E]">Same content & milestones</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 flex-shrink-0"></div>
                        <span className="text-sm text-[#1A1A2E]">Complete in 6 months</span>
                      </div>
                    </div>

                    <div className="bg-[#F8F7F4] rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#8A8A9D]">Completion</span>
                        <span className="text-sm font-semibold text-[#1A1A2E]">Dec 1, 2025</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button className="flex-1 h-12 border-2 border-gray-200 text-[#8A8A9D] rounded-xl font-semibold">
                    Cancel
                  </button>
                  <button className="flex-1 h-12 bg-[#5B4FCF] text-white rounded-xl font-semibold shadow-glow">
                    Apply
                  </button>
                </div>
              </div>
            </PhoneFrame>
          </div>
        </section>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default DesignShowcase;
