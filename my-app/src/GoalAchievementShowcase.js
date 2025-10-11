import React, { useState } from 'react';
import {
  Target, TrendingUp, BookOpen,
  Award, ArrowRight, Plus, Edit2, Trash2, Play,
  ChevronRight, User, Mail, Lock, Eye, EyeOff, Check, X, Sparkles,
  BarChart3, Search, Filter, Calendar, Clock, Image, Mic, Link,
  Lightbulb, Zap, Flag, Circle, CheckCircle
} from 'lucide-react';

/**
 * 目标达成助手 UI 设计展示
 *
 * 基于 Cherrypick 设计系统设计的目标管理应用
 * 包含 6 大功能模块的多方案设计展示
 */

const GoalAchievementShowcase = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部标题 */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#D4E8ED] rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-[#0D5C54]" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#0D5C54]">目标达成助手</h1>
                <p className="text-sm text-gray-500">移动端 UI 设计方案</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-[#E8F542] text-[#0D5C54] rounded-full font-semibold text-xs">
              Cherrypick Design System
            </span>
          </div>
        </div>
      </div>

      {/* 主内容区 - 所有方案纵向排布 */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-12">
        {/* 简介 */}
        <div className="bg-gradient-to-r from-[#D4E8ED] to-[#E8D5E8] rounded-2xl p-8">
          <h2 className="text-3xl font-black text-[#0D5C54] mb-4">移动端设计方案</h2>
          <p className="text-lg text-[#6B7B7A] mb-6 max-w-3xl">
            基于 Cherrypick iOS 设计系统，为目标达成助手设计的移动端 UI 方案。
            所有方案纵向排列，方便浏览对比。
          </p>
        </div>

        {/* 模块一：用户认证系统 */}
        <AuthenticationModule />

        {/* 模块二：目标创建与管理 */}
        <GoalManagementModule />

        {/* 模块三：AI 路径规划 */}
        <PathPlanningModule />

        {/* 模块四：学习日志记录 */}
        <JournalModule />

        {/* 模块五：智能总结与反馈 */}
        <SummaryModule />

        {/* 模块六：进度可视化 */}
        <DashboardModule />
      </div>
    </div>
  );
};

// ============================================================================
// 模块一：用户认证系统
// ============================================================================

const AuthenticationModule = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-[#D4E8ED] rounded-xl flex items-center justify-center">
          <User className="w-6 h-6 text-[#0D5C54]" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#0D5C54]">用户认证系统</h3>
          <p className="text-gray-600">注册、登录、密码找回</p>
        </div>
      </div>

      {/* 移动端方案 - 横向排列 */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        <MobileAuthV1 />
        <MobileAuthV2 />
        <MobileAuthV3 />
      </div>
    </div>
  );
};

// iOS 手机模拟器包装组件
const IPhoneFrame = ({ children, variant }) => {
  return (
    <div className="mx-auto" style={{ width: '375px' }}>
      {/* iPhone 外壳 */}
      <div className="bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
        {/* 屏幕区域 */}
        <div className="bg-white rounded-[2.5rem] overflow-hidden relative">
          {/* 刘海 */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-50"></div>

          {/* 状态栏 */}
          <div className="absolute top-0 left-0 right-0 h-11 flex items-center justify-between px-8 pt-2 z-40">
            <span className="text-sm font-semibold">09:41</span>
            <div className="flex items-center space-x-1">
              {/* 信号 */}
              <svg className="w-4 h-3" viewBox="0 0 16 12" fill="currentColor">
                <rect x="0" y="8" width="2" height="4" rx="0.5"/>
                <rect x="4" y="5" width="2" height="7" rx="0.5"/>
                <rect x="8" y="2" width="2" height="10" rx="0.5"/>
                <rect x="12" y="0" width="2" height="12" rx="0.5"/>
              </svg>
              {/* WiFi */}
              <svg className="w-4 h-3" viewBox="0 0 16 12" fill="currentColor">
                <path d="M8 12C8.55 12 9 11.55 9 11C9 10.45 8.55 10 8 10C7.45 10 7 10.45 7 11C7 11.55 7.45 12 8 12ZM8 7C9.1 7 10.1 7.4 10.82 8.08L12 6.92C10.79 5.84 9.5 5 8 5C6.5 5 5.21 5.84 4 6.92L5.18 8.08C5.9 7.4 6.9 7 8 7ZM8 0C5.24 0 2.77 1.17 1 3L2.18 4.17C3.6 2.83 5.68 2 8 2C10.32 2 12.4 2.83 13.82 4.17L15 3C13.23 1.17 10.76 0 8 0Z"/>
              </svg>
              {/* 电池 */}
              <svg className="w-6 h-3" viewBox="0 0 24 12" fill="none">
                <rect x="0.5" y="0.5" width="18" height="11" rx="2.5" stroke="currentColor"/>
                <rect x="2" y="2" width="15" height="8" rx="1" fill="currentColor"/>
                <rect x="19" y="4" width="2" height="4" rx="1" fill="currentColor"/>
              </svg>
            </div>
          </div>

          {/* 内容区域 */}
          <div className="pt-11">
            {children}
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-900 rounded-full opacity-60"></div>
        </div>
      </div>

      {/* 方案标签 */}
      <div className="text-center mt-3">
        <span className="text-xs text-gray-500 font-semibold">{variant}</span>
      </div>
    </div>
  );
};

// 移动端登录方案 V1 - 简洁版
const MobileAuthV1 = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <IPhoneFrame variant="方案 1: 简洁版">
      <div className="bg-[#D4E8ED] h-[700px] p-6 overflow-auto pb-8">
        <div className="text-center mb-12 mt-8">
          <div className="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-md">
            <Target className="w-10 h-10 text-[#0D5C54]" />
          </div>
          <h2 className="text-3xl font-black text-[#0D5C54]">欢迎回来</h2>
          <p className="text-[#6B7B7A] mt-2">登录以继续你的目标之旅</p>
        </div>

        <div className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="邮箱地址"
              className="w-full h-14 px-5 rounded-full bg-white border-2 border-transparent focus:border-[#A5205F] focus:outline-none text-[#0D5C54] placeholder-gray-400"
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="密码"
              className="w-full h-14 px-5 pr-12 rounded-full bg-white border-2 border-transparent focus:border-[#A5205F] focus:outline-none text-[#0D5C54] placeholder-gray-400"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <button className="w-full h-14 bg-[#A5205F] text-white rounded-full font-semibold text-lg shadow-lg hover:bg-[#8E1A51] transition-colors">
            登录
          </button>

          <button className="w-full h-14 bg-white text-[#A5205F] rounded-full font-semibold text-lg shadow-md">
            创建账号
          </button>
        </div>

        <div className="text-center mt-6">
          <a href="#" className="text-sm text-[#0D5C54] underline font-medium">
            忘记密码？
          </a>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 mb-3">或使用以下方式登录</p>
          <div className="flex justify-center space-x-3">
            <button className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center">
              <div className="w-5 h-5 bg-gray-300 rounded"></div>
            </button>
            <button className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center">
              <div className="w-5 h-5 bg-gray-300 rounded"></div>
            </button>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端登录方案 V2 - 卡片版
const MobileAuthV2 = () => {
  return (
    <IPhoneFrame variant="方案 2: 卡片版">
      <div className="bg-gradient-to-b from-[#D4E8ED] to-[#E8D5E8] h-[700px] p-6 overflow-auto pb-8">
        <div className="text-center mb-6 mt-4">
          <h2 className="text-2xl font-black text-[#0D5C54]">登录账号</h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">邮箱</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full h-12 pl-12 pr-4 rounded-2xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">密码</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full h-12 pl-12 pr-4 rounded-2xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-600">
                <input type="checkbox" className="mr-2 w-4 h-4 text-[#A5205F] rounded" />
                记住我
              </label>
              <a href="#" className="text-[#A5205F] font-medium">忘记密码？</a>
            </div>

            <button className="w-full h-12 bg-[#A5205F] text-white rounded-2xl font-semibold shadow-lg mt-6">
              登录
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            还没有账号？
            <a href="#" className="text-[#A5205F] font-semibold ml-1">立即注册</a>
          </p>
        </div>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-transparent text-gray-500">或</span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <button className="w-full h-12 bg-white rounded-2xl font-medium text-gray-700 shadow-md flex items-center justify-center space-x-2">
              <div className="w-5 h-5 bg-gray-300 rounded"></div>
              <span>使用 Google 登录</span>
            </button>
            <button className="w-full h-12 bg-black rounded-2xl font-medium text-white shadow-md flex items-center justify-center space-x-2">
              <div className="w-5 h-5 bg-white rounded"></div>
              <span>使用 Apple 登录</span>
            </button>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端登录方案 V3 - 渐进式
const MobileAuthV3 = () => {
  const [step, setStep] = useState(1);

  return (
    <IPhoneFrame variant="方案 3: 渐进式">
      <div className="bg-white h-[700px] flex flex-col pb-8">
        {/* 进度条 */}
        <div className="px-6 pt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">步骤 {step}/2</span>
            <span className="text-xs text-[#A5205F] font-semibold">{step === 1 ? '50%' : '100%'}</span>
          </div>
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#A5205F] transition-all duration-300 rounded-full"
              style={{ width: step === 1 ? '50%' : '100%' }}
            ></div>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-auto">
          {step === 1 ? (
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-black text-[#0D5C54] mb-2">你的邮箱？</h2>
                <p className="text-gray-500">我们会向这个邮箱发送验证码</p>
              </div>

              <input
                type="email"
                placeholder="your@email.com"
                className="w-full h-14 px-5 rounded-2xl bg-[#F5F5F5] border-2 border-gray-200 focus:border-[#A5205F] focus:bg-white focus:outline-none text-lg"
                autoFocus
              />

              <button
                onClick={() => setStep(2)}
                className="w-full h-14 bg-[#A5205F] text-white rounded-full font-semibold text-lg mt-6 shadow-lg flex items-center justify-center"
              >
                继续
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          ) : (
            <div>
              <button
                onClick={() => setStep(1)}
                className="text-[#A5205F] mb-6 flex items-center text-sm font-medium"
              >
                <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
                返回
              </button>

              <div className="mb-8">
                <h2 className="text-3xl font-black text-[#0D5C54] mb-2">设置密码</h2>
                <p className="text-gray-500">至少 8 个字符，包含字母和数字</p>
              </div>

              <div className="space-y-4">
                <input
                  type="password"
                  placeholder="密码"
                  className="w-full h-14 px-5 rounded-2xl bg-[#F5F5F5] border-2 border-gray-200 focus:border-[#A5205F] focus:bg-white focus:outline-none text-lg"
                />

                <input
                  type="password"
                  placeholder="确认密码"
                  className="w-full h-14 px-5 rounded-2xl bg-[#F5F5F5] border-2 border-gray-200 focus:border-[#A5205F] focus:bg-white focus:outline-none text-lg"
                />
              </div>

              <div className="mt-6 space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  至少 8 个字符
                </div>
                <div className="flex items-center text-sm text-gray-300">
                  <X className="w-4 h-4 mr-2" />
                  包含字母和数字
                </div>
              </div>

              <button className="w-full h-14 bg-[#A5205F] text-white rounded-full font-semibold text-lg mt-8 shadow-lg">
                创建账号
              </button>
            </div>
          )}
        </div>

        <div className="p-6 pt-0">
          <p className="text-xs text-center text-gray-500">
            继续即表示同意
            <a href="#" className="text-[#0D5C54] underline mx-1">服务条款</a>
            和
            <a href="#" className="text-[#0D5C54] underline mx-1">隐私政策</a>
          </p>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// Web 端登录方案 V1 - 分栏式
const WebAuthV1 = () => {
  return (
    <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white shadow-lg">
      <div className="grid grid-cols-2 h-[500px]">
        {/* 左侧 - 品牌区 */}
        <div className="bg-gradient-to-br from-[#D4E8ED] via-[#E8D5E8] to-[#F5E9E9] p-12 flex flex-col justify-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <Target className="w-10 h-10 text-[#0D5C54]" />
            </div>
            <h2 className="text-4xl font-black text-[#0D5C54] mb-3">
              目标达成助手
            </h2>
            <p className="text-lg text-[#6B7B7A]">
              AI 驱动的个性化目标管理，让每个目标都触手可及
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: Sparkles, text: 'AI 智能路径规划' },
              { icon: BookOpen, text: '多模态学习记录' },
              { icon: TrendingUp, text: '实时进度追踪' }
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/50 rounded-lg flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-[#A5205F]" />
                </div>
                <span className="text-[#0D5C54] font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧 - 表单区 */}
        <div className="p-12 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-[#0D5C54] mb-2">欢迎回来</h3>
          <p className="text-gray-500 mb-8">登录到你的账号</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">邮箱地址</label>
              <input
                type="email"
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-[#A5205F] focus:outline-none"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">密码</label>
              <input
                type="password"
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-[#A5205F] focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-600">
                <input type="checkbox" className="mr-2" />
                记住我 7 天
              </label>
              <a href="#" className="text-[#A5205F] font-medium hover:underline">
                忘记密码？
              </a>
            </div>

            <button className="w-full h-12 bg-[#A5205F] text-white rounded-xl font-semibold shadow-lg hover:bg-[#8E1A51] transition-colors">
              登录
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">或</span>
              </div>
            </div>

            <div className="space-y-2">
              <button className="w-full h-11 border-2 border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center space-x-2">
                <div className="w-5 h-5 bg-gray-300 rounded"></div>
                <span>Google 登录</span>
              </button>
            </div>

            <p className="text-center text-sm text-gray-600 mt-6">
              还没有账号？
              <a href="#" className="text-[#A5205F] font-semibold ml-1 hover:underline">
                立即注册
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="text-center py-2 bg-gray-50 border-t">
        <p className="text-xs text-gray-500 font-semibold">Web 方案 1: 分栏式</p>
      </div>
    </div>
  );
};

// Web 端登录方案 V2 - 居中卡片式
const WebAuthV2 = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-gradient-to-br from-[#D4E8ED] to-[#E8D5E8] shadow-lg">
      <div className="h-[500px] flex items-center justify-center p-8">
        <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#D4E8ED] rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Target className="w-10 h-10 text-[#0D5C54]" />
            </div>
            <h2 className="text-2xl font-black text-[#0D5C54]">目标达成助手</h2>
          </div>

          {/* 切换标签 */}
          <div className="flex bg-[#F5F5F5] rounded-2xl p-1 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-xl font-semibold text-sm transition-all ${
                isLogin ? 'bg-white text-[#0D5C54] shadow-sm' : 'text-gray-500'
              }`}
            >
              登录
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-xl font-semibold text-sm transition-all ${
                !isLogin ? 'bg-white text-[#0D5C54] shadow-sm' : 'text-gray-500'
              }`}
            >
              注册
            </button>
          </div>

          {/* 表单 */}
          <div className="space-y-4">
            <input
              type="email"
              placeholder="邮箱地址"
              className="w-full h-12 px-4 rounded-xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none"
            />

            <input
              type="password"
              placeholder="密码"
              className="w-full h-12 px-4 rounded-xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none"
            />

            {!isLogin && (
              <input
                type="password"
                placeholder="确认密码"
                className="w-full h-12 px-4 rounded-xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none"
              />
            )}

            {isLogin && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-gray-600">
                  <input type="checkbox" className="mr-2" />
                  记住我
                </label>
                <a href="#" className="text-[#A5205F] font-medium hover:underline">
                  忘记密码？
                </a>
              </div>
            )}

            <button className="w-full h-12 bg-[#A5205F] text-white rounded-xl font-semibold shadow-lg hover:bg-[#8E1A51] transition-colors mt-6">
              {isLogin ? '登录' : '创建账号'}
            </button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white text-gray-400">或使用</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="h-11 border-2 border-gray-200 rounded-xl hover:bg-gray-50 flex items-center justify-center">
                <div className="w-5 h-5 bg-gray-300 rounded"></div>
              </button>
              <button className="h-11 border-2 border-gray-200 rounded-xl hover:bg-gray-50 flex items-center justify-center">
                <div className="w-5 h-5 bg-gray-300 rounded"></div>
              </button>
            </div>

            {!isLogin && (
              <p className="text-xs text-center text-gray-500 mt-4">
                点击注册即表示同意
                <a href="#" className="text-[#0D5C54] underline mx-1">服务条款</a>
                和
                <a href="#" className="text-[#0D5C54] underline mx-1">隐私政策</a>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="text-center py-2 bg-white border-t">
        <p className="text-xs text-gray-500 font-semibold">Web 方案 2: 居中卡片式</p>
      </div>
    </div>
  );
};

// ============================================================================
// 模块二：目标创建与管理
// ============================================================================

const GoalManagementModule = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-[#D4E8ED] rounded-xl flex items-center justify-center">
          <Target className="w-6 h-6 text-[#0D5C54]" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#0D5C54]">目标创建与管理</h3>
          <p className="text-gray-600">创建目标、编辑管理</p>
        </div>
      </div>

      {/* 移动端方案 - 横向排列 */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        <MobileGoalV1 />
        <MobileGoalV2 />
        <MobileGoalV3 />
      </div>
    </div>
  );
};

// 移动端目标创建方案 V1 - 单页式
const MobileGoalV1 = () => {
  return (
    <IPhoneFrame variant="方案 1: 单页式">
      <div className="bg-white h-[700px] flex flex-col pb-8">
        <div className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-[#0D5C54] mb-2">创建新目标</h2>
            <p className="text-gray-500">告诉我们你想实现什么</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                目标标题 *
              </label>
              <input
                type="text"
                placeholder="例如：掌握 Python 编程"
                className="w-full h-12 px-4 rounded-xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                详细描述
              </label>
              <textarea
                placeholder="描述你的目标和期望达成的结果..."
                rows="4"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                目标类别
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['技能学习', '健康健身', '职业发展', '兴趣爱好'].map((cat, i) => (
                  <button
                    key={i}
                    className={`h-10 rounded-xl font-medium text-sm ${
                      i === 0
                        ? 'bg-[#1A5C45] text-[#E8F542]'
                        : 'bg-[#F5F5F5] text-gray-600 border-2 border-transparent hover:border-[#A5205F]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                预期完成日期
              </label>
              <input
                type="date"
                className="w-full h-12 px-4 rounded-xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                当前基础
              </label>
              <select className="w-full h-12 px-4 rounded-xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:bg-white focus:outline-none">
                <option>零基础</option>
                <option>初级</option>
                <option>中级</option>
                <option>有一定经验</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                每天可投入时间
              </label>
              <div className="flex space-x-2">
                {['15分钟', '30分钟', '1小时', '2小时'].map((time, i) => (
                  <button
                    key={i}
                    className={`flex-1 h-10 rounded-xl text-sm font-medium ${
                      i === 1
                        ? 'bg-[#A5205F] text-white'
                        : 'bg-[#F5F5F5] text-gray-600'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 pt-0 space-y-3">
          <button className="w-full h-12 bg-[#A5205F] text-white rounded-full font-semibold shadow-lg">
            创建目标
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端目标创建方案 V2 - 多步骤式
const MobileGoalV2 = () => {
  const steps = [
    { title: '基本信息', desc: '目标是什么' },
    { title: '时间投入', desc: '可以投入多少' },
    { title: '学习偏好', desc: '如何学习' }
  ];

  return (
    <IPhoneFrame variant="方案 2: 多步骤式">
      <div className="bg-[#F5E9E9] h-[700px] flex flex-col pb-8">
        {/* 步骤指示器 */}
        <div className="px-6 pt-6">
          <div className="flex items-center justify-between mb-6">
            {steps.map((step, i) => (
              <div key={i} className="flex-1 flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  i === 0 ? 'bg-[#A5205F] text-white' : 'bg-white text-gray-400'
                }`}>
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${i === 0 ? 'bg-gray-300' : 'bg-gray-200'}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 px-6 overflow-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-[#0D5C54] mb-1">基本信息</h2>
            <p className="text-gray-500">你想实现什么目标？</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                目标标题
              </label>
              <input
                type="text"
                placeholder="简短描述你的目标"
                className="w-full h-14 px-4 rounded-2xl bg-white border-2 border-transparent focus:border-[#A5205F] focus:outline-none text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                目标类别
              </label>
              <div className="space-y-2">
                {[
                  { icon: '💻', name: '技能学习' },
                  { icon: '💪', name: '健康健身' },
                  { icon: '📈', name: '职业发展' },
                  { icon: '🎨', name: '兴趣爱好' }
                ].map((cat, i) => (
                  <button
                    key={i}
                    className={`w-full h-14 rounded-2xl flex items-center px-5 font-medium transition-all ${
                      i === 0
                        ? 'bg-[#1A5C45] text-white shadow-lg scale-[1.02]'
                        : 'bg-white text-[#0D5C54] hover:shadow-md'
                    }`}
                  >
                    <span className="text-2xl mr-3">{cat.icon}</span>
                    <span>{cat.name}</span>
                    {i === 0 && <Check className="w-5 h-5 ml-auto text-[#E8F542]" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-2">
          <button className="w-full h-14 bg-[#A5205F] text-white rounded-full font-semibold text-lg shadow-lg flex items-center justify-center">
            下一步
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
          <button className="w-full h-12 text-gray-500 font-medium">
            跳过，稍后设置
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端目标列表方案 V3
const MobileGoalV3 = () => {
  const goals = [
    { title: '掌握 Python 编程', progress: 65, days: 28, color: 'bg-[#0D5C54]' },
    { title: '每天运动 30 分钟', progress: 40, days: 12, color: 'bg-[#A5205F]' },
    { title: '阅读 12 本书', progress: 25, days: 3, color: 'bg-[#1A5C45]' }
  ];

  return (
    <IPhoneFrame variant="方案 3: 目标列表">
      <div className="bg-[#D4E8ED] h-[700px] overflow-auto p-6 pb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-[#0D5C54] mb-1">我的目标</h2>
          <p className="text-gray-600">你有 {goals.length} 个活跃目标</p>
        </div>

        {/* 搜索和筛选 */}
        <div className="flex space-x-2 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索目标..."
              className="w-full h-10 pl-10 pr-4 rounded-full bg-white border-2 border-transparent focus:border-[#A5205F] focus:outline-none text-sm"
            />
          </div>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <Filter className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* 目标卡片列表 */}
        <div className="space-y-4">
          {goals.map((goal, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-md">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-[#0D5C54] mb-1">{goal.title}</h3>
                  <p className="text-xs text-gray-500">已坚持 {goal.days} 天</p>
                </div>
                <button className="w-8 h-8 bg-[#F5F5F5] rounded-lg flex items-center justify-center">
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              {/* 进度条 */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-500">进度</span>
                  <span className="font-semibold text-[#A5205F]">{goal.progress}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${goal.color} rounded-full transition-all`}
                    style={{ width: `${goal.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex space-x-2">
                <button className="flex-1 h-9 bg-[#A5205F] text-white rounded-xl text-sm font-semibold flex items-center justify-center">
                  <Play className="w-4 h-4 mr-1" />
                  继续学习
                </button>
                <button className="w-9 h-9 bg-[#F5F5F5] rounded-xl flex items-center justify-center">
                  <Edit2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 创建新目标按钮 */}
        <button className="w-full mt-4 h-14 border-2 border-dashed border-[#A5205F] rounded-2xl text-[#A5205F] font-semibold flex items-center justify-center hover:bg-white/50">
          <Plus className="w-5 h-5 mr-2" />
          创建新目标
        </button>
      </div>
    </IPhoneFrame>
  );
};

// Web 端目标创建方案 V1
const WebGoalV1 = () => {
  return (
    <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white shadow-lg">
      <div className="h-[500px] flex">
        {/* 左侧导航 */}
        <div className="w-64 bg-[#F5F5F5] p-6">
          <h3 className="text-sm font-semibold text-gray-500 mb-4">创建步骤</h3>
          <div className="space-y-3">
            {[
              { step: 1, title: '基本信息', active: true },
              { step: 2, title: '时间规划', active: false },
              { step: 3, title: '学习偏好', active: false },
              { step: 4, title: '确认创建', active: false }
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center space-x-3 p-3 rounded-xl transition-all ${
                  item.active ? 'bg-white shadow-sm' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                  item.active ? 'bg-[#A5205F] text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  {item.step}
                </div>
                <span className={`text-sm font-medium ${
                  item.active ? 'text-[#0D5C54]' : 'text-gray-400'
                }`}>
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧表单 */}
        <div className="flex-1 p-8 overflow-auto">
          <div className="max-w-xl">
            <h2 className="text-3xl font-black text-[#0D5C54] mb-2">创建新目标</h2>
            <p className="text-gray-500 mb-8">告诉我们你想实现什么</p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                  目标标题 *
                </label>
                <input
                  type="text"
                  placeholder="例如：掌握 Python 编程"
                  className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-[#A5205F] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                  详细描述
                </label>
                <textarea
                  placeholder="描述你的目标和期望达成的结果..."
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#A5205F] focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0D5C54] mb-3">
                  目标类别
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: '💻', name: '技能学习' },
                    { icon: '💪', name: '健康健身' },
                    { icon: '📈', name: '职业发展' },
                    { icon: '🎨', name: '兴趣爱好' }
                  ].map((cat, i) => (
                    <button
                      key={i}
                      className={`h-16 rounded-xl flex flex-col items-center justify-center space-y-1 font-medium transition-all ${
                        i === 0
                          ? 'bg-[#1A5C45] text-white shadow-lg'
                          : 'bg-[#F5F5F5] text-[#0D5C54] hover:bg-gray-200'
                      }`}
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <span className="text-sm">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                    预期完成日期
                  </label>
                  <input
                    type="date"
                    className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-[#A5205F] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0D5C54] mb-2">
                    当前基础
                  </label>
                  <select className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-[#A5205F] focus:outline-none">
                    <option>零基础</option>
                    <option>初级</option>
                    <option>中级</option>
                    <option>有一定经验</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button className="flex-1 h-12 bg-[#A5205F] text-white rounded-xl font-semibold shadow-lg hover:bg-[#8E1A51]">
                  下一步
                </button>
                <button className="h-12 px-6 border-2 border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50">
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center py-2 bg-gray-50 border-t">
        <p className="text-xs text-gray-500 font-semibold">Web 方案 1: 侧边导航式</p>
      </div>
    </div>
  );
};

// Web 端目标管理方案 V2
const WebGoalV2 = () => {
  const goals = [
    { title: '掌握 Python 编程', progress: 65, days: 28, status: 'active' },
    { title: '每天运动 30 分钟', progress: 40, days: 12, status: 'active' },
    { title: '阅读 12 本书', progress: 25, days: 3, status: 'active' },
    { title: '学习设计思维', progress: 100, days: 60, status: 'completed' }
  ];

  return (
    <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-[#F5F5F5] shadow-lg">
      <div className="h-[500px] p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-[#0D5C54]">我的目标</h2>
            <p className="text-gray-500">管理你的所有目标</p>
          </div>
          <button className="h-11 px-6 bg-[#A5205F] text-white rounded-xl font-semibold shadow-lg hover:bg-[#8E1A51] flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            新建目标
          </button>
        </div>

        {/* 筛选标签 */}
        <div className="flex space-x-2 mb-6">
          {[
            { label: '全部', count: 4 },
            { label: '进行中', count: 3 },
            { label: '已完成', count: 1 },
            { label: '已暂停', count: 0 }
          ].map((tab, i) => (
            <button
              key={i}
              className={`px-4 h-9 rounded-xl font-semibold text-sm transition-all ${
                i === 0
                  ? 'bg-white text-[#A5205F] shadow-sm'
                  : 'text-gray-500 hover:bg-white/50'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* 目标表格 */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#F5F5F5]">
              <tr className="text-left">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">目标</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">进度</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">天数</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">状态</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {goals.map((goal, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-[#0D5C54]">{goal.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-[120px]">
                        <div
                          className="h-full bg-[#A5205F] rounded-full"
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-600 min-w-[40px]">
                        {goal.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{goal.days} 天</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      goal.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {goal.status === 'completed' ? '已完成' : '进行中'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="w-8 h-8 bg-[#F5F5F5] rounded-lg flex items-center justify-center hover:bg-gray-200">
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="w-8 h-8 bg-[#F5F5F5] rounded-lg flex items-center justify-center hover:bg-gray-200">
                        <Trash2 className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center py-2 bg-white border-t">
        <p className="text-xs text-gray-500 font-semibold">Web 方案 2: 表格管理式</p>
      </div>
    </div>
  );
};

// ============================================================================
// 其他模块的占位组件（路径规划、日志、总结、仪表盘）
// ============================================================================

// ============================================================================
// 模块三：AI 路径规划
// ============================================================================

const PathPlanningModule = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-[#D4E8ED] rounded-xl flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-[#0D5C54]" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#0D5C54]">AI 路径规划</h3>
          <p className="text-gray-600">智能生成学习路径和里程碑</p>
        </div>
      </div>

      {/* 移动端方案 - 横向排列 */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        <MobilePathV1 />
        <MobilePathV2 />
        <MobilePathV3 />
      </div>
    </div>
  );
};

// 移动端路径规划方案 V1 - 时间轴式
const MobilePathV1 = () => {
  const milestones = [
    { title: '基础入门', date: '第 1-2 周', status: 'completed', tasks: 3 },
    { title: '进阶练习', date: '第 3-4 周', status: 'current', tasks: 5 },
    { title: '项目实战', date: '第 5-6 周', status: 'upcoming', tasks: 4 },
    { title: '综合提升', date: '第 7-8 周', status: 'upcoming', tasks: 6 }
  ];

  return (
    <IPhoneFrame variant="方案 1: 时间轴式">
      <div className="bg-white h-[700px] flex flex-col pb-8">
        <div className="p-6 overflow-auto flex-1">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-[#0D5C54] mb-2">学习路径</h2>
            <p className="text-gray-500">AI 为你定制的成长路线</p>
          </div>

          {/* 路径卡片 */}
          <div className="bg-gradient-to-br from-[#D4E8ED] to-[#E8D5E8] rounded-2xl p-5 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#A5205F]" />
                <span className="font-bold text-[#0D5C54]">AI 推荐路径</span>
              </div>
              <span className="text-xs text-gray-600 bg-white px-3 py-1 rounded-full">8 周计划</span>
            </div>
            <p className="text-sm text-[#6B7B7A]">
              基于你的基础和时间，我们为你规划了循序渐进的学习路径
            </p>
          </div>

          {/* 时间轴里程碑 */}
          <div className="space-y-4">
            {milestones.map((milestone, i) => (
              <div key={i} className="flex">
                {/* 时间轴线 */}
                <div className="flex flex-col items-center mr-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    milestone.status === 'completed' ? 'bg-[#0D5C54]' :
                    milestone.status === 'current' ? 'bg-[#A5205F]' : 'bg-gray-200'
                  }`}>
                    {milestone.status === 'completed' ? (
                      <CheckCircle className="w-6 h-6 text-white" />
                    ) : milestone.status === 'current' ? (
                      <Circle className="w-6 h-6 text-white fill-white" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  {i < milestones.length - 1 && (
                    <div className={`w-0.5 h-16 ${
                      milestone.status === 'completed' ? 'bg-[#0D5C54]' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>

                {/* 里程碑卡片 */}
                <div className={`flex-1 rounded-xl p-4 ${
                  milestone.status === 'current'
                    ? 'bg-[#E8D5E8] border-2 border-[#A5205F]'
                    : 'bg-[#F5F5F5]'
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-[#0D5C54]">{milestone.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">{milestone.date}</p>
                    </div>
                    <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded-full">
                      {milestone.tasks} 任务
                    </span>
                  </div>
                  {milestone.status === 'current' && (
                    <button className="w-full mt-3 h-9 bg-[#A5205F] text-white rounded-xl text-sm font-semibold">
                      开始学习
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端路径规划方案 V2 - 卡片瀑布流
const MobilePathV2 = () => {
  return (
    <IPhoneFrame variant="方案 2: 卡片式">
      <div className="bg-[#D4E8ED] h-[700px] p-6 overflow-auto pb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-[#0D5C54] mb-1">AI 学习路径</h2>
          <p className="text-sm text-gray-600">根据你的目标智能生成</p>
        </div>

        {/* AI 建议卡片 */}
        <div className="bg-gradient-to-br from-[#A5205F] to-[#8E1A51] rounded-2xl p-5 mb-4 text-white">
          <div className="flex items-center space-x-2 mb-3">
            <Zap className="w-5 h-5" />
            <span className="font-bold">快速开始建议</span>
          </div>
          <p className="text-sm text-white/90">
            先从 Python 基础语法开始，每天学习 30 分钟，预计 2 周完成基础部分
          </p>
          <button className="mt-4 w-full h-10 bg-white/20 backdrop-blur rounded-xl text-white font-semibold text-sm">
            采纳建议
          </button>
        </div>

        {/* 阶段卡片 */}
        <div className="space-y-3">
          {[
            { phase: '阶段一', title: '基础入门', duration: '2 周', progress: 100, color: 'bg-[#0D5C54]' },
            { phase: '阶段二', title: '核心概念', duration: '3 周', progress: 60, color: 'bg-[#A5205F]' },
            { phase: '阶段三', title: '实战项目', duration: '3 周', progress: 0, color: 'bg-gray-300' }
          ].map((stage, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-xs text-gray-500">{stage.phase}</span>
                  <h3 className="font-bold text-[#0D5C54]">{stage.title}</h3>
                </div>
                <div className="text-right">
                  <Calendar className="w-4 h-4 text-gray-400 ml-auto mb-1" />
                  <span className="text-xs text-gray-600">{stage.duration}</span>
                </div>
              </div>

              {/* 进度条 */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-500">完成度</span>
                  <span className="font-semibold text-[#A5205F]">{stage.progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${stage.color} rounded-full transition-all`}
                    style={{ width: `${stage.progress}%` }}
                  ></div>
                </div>
              </div>

              {stage.progress > 0 && stage.progress < 100 && (
                <button className="w-full h-9 bg-[#A5205F] text-white rounded-xl text-sm font-semibold flex items-center justify-center">
                  <Play className="w-4 h-4 mr-1" />
                  继续学习
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端路径规划方案 V3 - 地图导航式
const MobilePathV3 = () => {
  return (
    <IPhoneFrame variant="方案 3: 地图式">
      <div className="bg-gradient-to-b from-[#E8F542] to-[#D4E8ED] h-[700px] flex flex-col pb-8">
        <div className="p-6">
          <h2 className="text-2xl font-black text-[#0D5C54] mb-1">技能地图</h2>
          <p className="text-sm text-[#6B7B7A]">解锁你的成长路径</p>
        </div>

        <div className="flex-1 px-6 overflow-auto">
          {/* 技能节点 */}
          <div className="relative">
            {/* 路径线 */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-[#0D5C54]/20 -translate-x-1/2"></div>

            {/* 节点 */}
            <div className="space-y-8">
              {[
                { skill: 'Python 基础', status: 'completed', icon: '🎯', tasks: 12, completed: 12 },
                { skill: '数据结构', status: 'current', icon: '📊', tasks: 8, completed: 5 },
                { skill: '算法入门', status: 'locked', icon: '🔒', tasks: 10, completed: 0 },
                { skill: 'Web 开发', status: 'locked', icon: '🌐', tasks: 15, completed: 0 },
                { skill: '项目实战', status: 'locked', icon: '🚀', tasks: 6, completed: 0 }
              ].map((node, i) => (
                <div key={i} className="relative">
                  {/* 节点圆圈 */}
                  <div className="absolute left-1/2 -translate-x-1/2 -mt-2">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg ${
                      node.status === 'completed' ? 'bg-[#0D5C54]' :
                      node.status === 'current' ? 'bg-[#A5205F]' : 'bg-gray-300'
                    }`}>
                      {node.icon}
                    </div>
                  </div>

                  {/* 内容卡片 - 左右交替 */}
                  <div className={`${i % 2 === 0 ? 'ml-0 mr-auto pr-20' : 'ml-auto mr-0 pl-20'} w-full`}>
                    <div className="bg-white rounded-xl p-4 shadow-md">
                      <h3 className="font-bold text-[#0D5C54] mb-2">{node.skill}</h3>
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                        <span>{node.completed}/{node.tasks} 任务完成</span>
                        {node.status === 'completed' && (
                          <span className="text-[#0D5C54] font-semibold flex items-center">
                            <Check className="w-3 h-3 mr-1" />
                            已完成
                          </span>
                        )}
                      </div>
                      {node.status === 'current' && (
                        <>
                          <div className="h-1 bg-gray-100 rounded-full mb-2">
                            <div
                              className="h-full bg-[#A5205F] rounded-full"
                              style={{ width: `${(node.completed/node.tasks)*100}%` }}
                            ></div>
                          </div>
                          <button className="w-full h-8 bg-[#A5205F] text-white rounded-lg text-xs font-semibold">
                            继续解锁
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// ============================================================================
// 模块四：学习日志记录
// ============================================================================

const JournalModule = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-[#D4E8ED] rounded-xl flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-[#0D5C54]" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#0D5C54]">学习日志记录</h3>
          <p className="text-gray-600">记录每天的学习过程和收获</p>
        </div>
      </div>

      {/* 移动端方案 - 横向排列 */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        <MobileJournalV1 />
        <MobileJournalV2 />
        <MobileJournalV3 />
      </div>
    </div>
  );
};

// 移动端日志方案 V1 - 简洁编辑器
const MobileJournalV1 = () => {
  return (
    <IPhoneFrame variant="方案 1: 简洁版">
      <div className="bg-white h-[700px] flex flex-col pb-8">
        <div className="p-6 flex-1 overflow-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-[#0D5C54] mb-2">今日学习</h2>
            <p className="text-sm text-gray-500">2024年10月11日 星期五</p>
          </div>

          {/* 内容输入区 */}
          <textarea
            placeholder="今天学了什么?有什么收获?..."
            className="w-full h-48 p-4 rounded-xl bg-[#F5F5F5] border-2 border-transparent focus:border-[#A5205F] focus:outline-none resize-none text-[#0D5C54]"
          />

          {/* 快捷标签 */}
          <div className="mt-4">
            <p className="text-xs text-gray-500 mb-2">快捷标签</p>
            <div className="flex flex-wrap gap-2">
              {['重要', '疑问', '灵感', '总结'].map((tag, i) => (
                <button
                  key={i}
                  className="px-3 py-1 bg-[#E8F542] text-[#0D5C54] rounded-full text-sm font-medium"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {/* 学习时长 */}
          <div className="mt-6 bg-[#D4E8ED] rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[#0D5C54]">学习时长</span>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#0D5C54]" />
                <span className="text-lg font-black text-[#0D5C54]">45 分钟</span>
              </div>
            </div>
          </div>

          {/* 附件按钮 */}
          <div className="mt-6 grid grid-cols-3 gap-2">
            <button className="h-10 bg-[#F5F5F5] rounded-xl flex items-center justify-center space-x-1 text-sm text-gray-600">
              <Image className="w-4 h-4" />
              <span>图片</span>
            </button>
            <button className="h-10 bg-[#F5F5F5] rounded-xl flex items-center justify-center space-x-1 text-sm text-gray-600">
              <Mic className="w-4 h-4" />
              <span>语音</span>
            </button>
            <button className="h-10 bg-[#F5F5F5] rounded-xl flex items-center justify-center space-x-1 text-sm text-gray-600">
              <Link className="w-4 h-4" />
              <span>链接</span>
            </button>
          </div>
        </div>

        <div className="px-6 pb-2">
          <button className="w-full h-12 bg-[#A5205F] text-white rounded-full font-semibold shadow-lg">
            保存日志
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端日志方案 V2 - 卡片式记录
const MobileJournalV2 = () => {
  const entries = [
    { time: '14:30', content: '学习了 Python 列表推导式，感觉很有用！', type: 'text', tags: ['重要'] },
    { time: '15:45', content: '语音备注...', type: 'voice', duration: '2:34', tags: [] },
    { time: '16:20', content: '参考文章链接', type: 'link', url: 'docs.python.org', tags: [] }
  ];

  return (
    <IPhoneFrame variant="方案 2: 卡片式">
      <div className="bg-[#F5E9E9] h-[700px] flex flex-col pb-8">
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-black text-[#0D5C54]">学习记录</h2>
            <button className="w-10 h-10 bg-[#A5205F] rounded-full flex items-center justify-center shadow-lg">
              <Plus className="w-5 h-5 text-white" />
            </button>
          </div>
          <p className="text-sm text-gray-600">今天 · 3 条记录</p>
        </div>

        <div className="flex-1 px-6 overflow-auto space-y-3">
          {entries.map((entry, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs text-gray-500">{entry.time}</span>
                {entry.type === 'voice' && (
                  <div className="flex items-center space-x-1">
                    <Mic className="w-3 h-3 text-[#A5205F]" />
                    <span className="text-xs text-[#A5205F]">{entry.duration}</span>
                  </div>
                )}
                {entry.type === 'link' && (
                  <Link className="w-4 h-4 text-[#0D5C54]" />
                )}
              </div>

              <p className="text-sm text-[#0D5C54] mb-2">{entry.content}</p>

              {entry.type === 'link' && entry.url && (
                <div className="bg-[#F5F5F5] rounded-lg p-2 text-xs text-gray-600">
                  {entry.url}
                </div>
              )}

              {entry.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {entry.tags.map((tag, j) => (
                    <span key={j} className="px-2 py-0.5 bg-[#E8F542] text-[#0D5C54] rounded-full text-xs font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-6">
          <div className="bg-[#D4E8ED] rounded-xl p-4 text-center">
            <p className="text-sm font-semibold text-[#0D5C54] mb-1">今日学习</p>
            <p className="text-2xl font-black text-[#0D5C54]">1 小时 15 分</p>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端日志方案 V3 - 时间轴视图
const MobileJournalV3 = () => {
  return (
    <IPhoneFrame variant="方案 3: 时间轴">
      <div className="bg-white h-[700px] flex flex-col pb-8">
        <div className="p-6 bg-gradient-to-r from-[#D4E8ED] to-[#E8D5E8]">
          <h2 className="text-2xl font-black text-[#0D5C54] mb-1">学习时间线</h2>
          <p className="text-sm text-gray-600">10月11日 · 周五</p>
        </div>

        <div className="flex-1 p-6 overflow-auto">
          {/* 统计卡片 */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-[#D4E8ED] rounded-xl p-3">
              <p className="text-xs text-gray-600 mb-1">累计时长</p>
              <p className="text-lg font-black text-[#0D5C54]">1h 45m</p>
            </div>
            <div className="bg-[#E8D5E8] rounded-xl p-3">
              <p className="text-xs text-gray-600 mb-1">记录条数</p>
              <p className="text-lg font-black text-[#A5205F]">8 条</p>
            </div>
          </div>

          {/* 时间轴 */}
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

            <div className="space-y-4">
              {[
                { time: '09:00', title: '开始学习', content: 'Python 基础语法复习', color: 'bg-[#0D5C54]' },
                { time: '10:30', title: '练习代码', content: '完成了 5 个编程练习题', color: 'bg-[#A5205F]' },
                { time: '14:00', title: '观看视频', content: '列表推导式教程', color: 'bg-[#0D5C54]' },
                { time: '16:30', title: '复习总结', content: '今天的重点知识整理', color: 'bg-[#A5205F]' }
              ].map((item, i) => (
                <div key={i} className="flex">
                  <div className="relative z-10">
                    <div className={`w-8 h-8 ${item.color} rounded-full flex items-center justify-center mr-3`}>
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>

                  <div className="flex-1 pb-4">
                    <div className="bg-[#F5F5F5] rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-500">{item.time}</span>
                        <span className={`text-xs font-semibold ${
                          item.color === 'bg-[#0D5C54]' ? 'text-[#0D5C54]' : 'text-[#A5205F]'
                        }`}>
                          {item.title}
                        </span>
                      </div>
                      <p className="text-sm text-[#0D5C54]">{item.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6">
          <button className="w-full h-12 bg-[#E8F542] text-[#0D5C54] rounded-full font-semibold shadow-lg flex items-center justify-center">
            <Plus className="w-5 h-5 mr-2" />
            添加记录
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// ============================================================================
// 模块五：智能总结与反馈
// ============================================================================

const SummaryModule = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-[#D4E8ED] rounded-xl flex items-center justify-center">
          <Award className="w-6 h-6 text-[#0D5C54]" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#0D5C54]">智能总结与反馈</h3>
          <p className="text-gray-600">AI 分析你的学习情况并给出建议</p>
        </div>
      </div>

      {/* 移动端方案 - 横向排列 */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        <MobileSummaryV1 />
        <MobileSummaryV2 />
        <MobileSummaryV3 />
      </div>
    </div>
  );
};

// 移动端总结方案 V1 - 每日总结
const MobileSummaryV1 = () => {
  return (
    <IPhoneFrame variant="方案 1: 每日总结">
      <div className="bg-gradient-to-b from-[#D4E8ED] to-white h-[700px] flex flex-col pb-8">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-black text-[#0D5C54]">今日总结</h2>
              <p className="text-sm text-gray-600">10月11日 · 周五</p>
            </div>
            <div className="w-12 h-12 bg-[#E8F542] rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-[#0D5C54]" />
            </div>
          </div>

          {/* 成就徽章 */}
          <div className="bg-gradient-to-br from-[#A5205F] to-[#8E1A51] rounded-2xl p-5 text-white mb-4">
            <div className="flex items-center space-x-3 mb-3">
              <Award className="w-8 h-8" />
              <div>
                <p className="font-bold">坚持学习 7 天</p>
                <p className="text-xs text-white/80">你真棒!保持下去!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 px-6 overflow-auto space-y-4">
          {/* 今日数据 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">今日数据</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-2xl font-black text-[#0D5C54]">2h</p>
                <p className="text-xs text-gray-500">学习时长</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-[#A5205F]">8</p>
                <p className="text-xs text-gray-500">完成任务</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-[#0D5C54]">5</p>
                <p className="text-xs text-gray-500">记录条数</p>
              </div>
            </div>
          </div>

          {/* AI 分析 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <Lightbulb className="w-5 h-5 text-[#A5205F]" />
              <h3 className="font-bold text-[#0D5C54]">AI 分析</h3>
            </div>
            <p className="text-sm text-[#6B7B7A] leading-relaxed">
              今天的学习效率很高!你在列表推导式上花费的时间最多,并且已经掌握了核心概念。建议明天继续深入函数式编程。
            </p>
          </div>

          {/* 明日建议 */}
          <div className="bg-[#E8F542] rounded-xl p-4">
            <h3 className="font-bold text-[#0D5C54] mb-2">明日建议</h3>
            <ul className="space-y-2 text-sm text-[#6B7B7A]">
              <li className="flex items-start">
                <span className="text-[#0D5C54] mr-2">•</span>
                <span>复习今天学习的列表推导式</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#0D5C54] mr-2">•</span>
                <span>开始学习函数式编程基础</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#0D5C54] mr-2">•</span>
                <span>完成 3 个练习题巩固知识</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端总结方案 V2 - 每周回顾
const MobileSummaryV2 = () => {
  return (
    <IPhoneFrame variant="方案 2: 每周回顾">
      <div className="bg-white h-[700px] flex flex-col pb-8">
        <div className="p-6 bg-gradient-to-r from-[#D4E8ED] to-[#E8D5E8]">
          <h2 className="text-2xl font-black text-[#0D5C54] mb-1">本周回顾</h2>
          <p className="text-sm text-gray-600">10月7日 - 10月13日</p>
        </div>

        <div className="flex-1 p-6 overflow-auto space-y-4">
          {/* 总体进度 */}
          <div className="bg-gradient-to-br from-[#0D5C54] to-[#1A5C45] rounded-2xl p-5 text-white">
            <p className="text-sm text-white/80 mb-2">本周完成度</p>
            <div className="flex items-end space-x-3 mb-3">
              <p className="text-4xl font-black">85%</p>
              <p className="text-lg text-white/80 pb-1">↑ 12%</p>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{width: '85%'}}></div>
            </div>
          </div>

          {/* 每日完成情况 */}
          <div className="bg-[#F5F5F5] rounded-xl p-4">
            <h3 className="font-bold text-[#0D5C54] mb-3">每日完成情况</h3>
            <div className="flex justify-between items-end h-32">
              {[
                {day: '周一', height: 60, value: '1.5h'},
                {day: '周二', height: 80, value: '2h'},
                {day: '周三', height: 40, value: '1h'},
                {day: '周四', height: 90, value: '2.5h'},
                {day: '周五', height: 70, value: '2h'},
                {day: '周六', height: 50, value: '1.5h'},
                {day: '周日', height: 30, value: '0.5h'}
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center flex-1">
                  <div className="w-full flex items-end justify-center mb-2">
                    <div
                      className="w-8 bg-[#A5205F] rounded-t"
                      style={{height: `${item.height}px`}}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">{item.day}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 本周亮点 */}
          <div className="bg-white rounded-xl p-4 border-2 border-[#E8F542]">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-[#E8F542] rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-[#0D5C54]" />
              </div>
              <h3 className="font-bold text-[#0D5C54]">本周亮点</h3>
            </div>
            <ul className="space-y-2 text-sm text-[#6B7B7A]">
              <li>✨ 完成了 Python 基础全部章节</li>
              <li>🎯 连续学习 7 天,创下新纪录</li>
              <li>📝 写了 12 条学习日志</li>
            </ul>
          </div>

          {/* 下周目标 */}
          <div className="bg-[#D4E8ED] rounded-xl p-4">
            <h3 className="font-bold text-[#0D5C54] mb-2">下周目标</h3>
            <div className="space-y-2">
              {['学习函数式编程', '完成 10 个练习题', '做一个小项目'].map((goal, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-[#0D5C54] rounded"></div>
                  <span className="text-sm text-[#0D5C54]">{goal}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端总结方案 V3 - AI 洞察
const MobileSummaryV3 = () => {
  return (
    <IPhoneFrame variant="方案 3: AI 洞察">
      <div className="bg-[#F5E9E9] h-[700px] flex flex-col pb-8">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#A5205F] to-[#8E1A51] rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#0D5C54]">AI 洞察</h2>
              <p className="text-sm text-gray-600">个性化学习报告</p>
            </div>
          </div>
        </div>

        <div className="flex-1 px-6 overflow-auto space-y-4">
          {/* 学习风格分析 */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">你的学习风格</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">实践型</span>
                  <span className="text-sm font-semibold text-[#0D5C54]">85%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div className="h-full bg-[#0D5C54] rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">理论型</span>
                  <span className="text-sm font-semibold text-[#A5205F]">65%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div className="h-full bg-[#A5205F] rounded-full" style={{width: '65%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">视觉型</span>
                  <span className="text-sm font-semibold text-[#0D5C54]">75%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div className="h-full bg-[#0D5C54] rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* 最佳学习时段 */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">最佳学习时段</h3>
            <div className="bg-[#E8F542] rounded-xl p-4 text-center">
              <Clock className="w-8 h-8 text-[#0D5C54] mx-auto mb-2" />
              <p className="text-lg font-black text-[#0D5C54]">下午 2-4 点</p>
              <p className="text-xs text-[#6B7B7A] mt-1">效率提升 40%</p>
            </div>
          </div>

          {/* 知识掌握雷达图 */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">知识掌握程度</h3>
            <div className="space-y-2">
              {[
                {skill: '基础语法', level: 90},
                {skill: '数据结构', level: 65},
                {skill: '算法思维', level: 45},
                {skill: '项目实践', level: 30}
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 w-20">{item.skill}</span>
                  <div className="flex-1 mx-3 h-2 bg-gray-100 rounded-full">
                    <div
                      className="h-full bg-gradient-to-r from-[#0D5C54] to-[#A5205F] rounded-full"
                      style={{width: `${item.level}%`}}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-[#0D5C54] w-10 text-right">{item.level}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI 建议卡片 */}
          <div className="bg-gradient-to-br from-[#A5205F] to-[#8E1A51] rounded-2xl p-5 text-white">
            <div className="flex items-center space-x-2 mb-3">
              <Lightbulb className="w-5 h-5" />
              <h3 className="font-bold">个性化建议</h3>
            </div>
            <p className="text-sm text-white/90">
              根据你的学习风格,建议多做实践项目来巩固知识。可以尝试每学完一个知识点就写一个小程序来应用。
            </p>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// ============================================================================
// 模块六：进度可视化
// ============================================================================

const DashboardModule = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-[#D4E8ED] rounded-xl flex items-center justify-center">
          <BarChart3 className="w-6 h-6 text-[#0D5C54]" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#0D5C54]">进度可视化</h3>
          <p className="text-gray-600">直观展示你的学习进展</p>
        </div>
      </div>

      {/* 移动端方案 - 横向排列 */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        <MobileDashboardV1 />
        <MobileDashboardV2 />
        <MobileDashboardV3 />
      </div>
    </div>
  );
};

// 移动端仪表盘方案 V1 - 综合仪表盘
const MobileDashboardV1 = () => {
  return (
    <IPhoneFrame variant="方案 1: 综合仪表盘">
      <div className="bg-[#F5F5F5] h-[700px] overflow-auto pb-8">
        <div className="p-6 bg-gradient-to-br from-[#0D5C54] to-[#1A5C45] text-white">
          <h2 className="text-2xl font-black mb-1">学习仪表盘</h2>
          <p className="text-sm text-white/80">本月数据总览</p>
        </div>

        <div className="p-6 space-y-4">
          {/* 核心指标卡片 */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">累计学习</span>
                <Clock className="w-4 h-4 text-[#0D5C54]" />
              </div>
              <p className="text-2xl font-black text-[#0D5C54]">48.5 小时</p>
              <p className="text-xs text-green-600 mt-1">↑ 15% vs 上月</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">完成任务</span>
                <CheckCircle className="w-4 h-4 text-[#A5205F]" />
              </div>
              <p className="text-2xl font-black text-[#A5205F]">86 个</p>
              <p className="text-xs text-green-600 mt-1">↑ 22% vs 上月</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">连续天数</span>
                <Flag className="w-4 h-4 text-[#0D5C54]" />
              </div>
              <p className="text-2xl font-black text-[#0D5C54]">15 天</p>
              <p className="text-xs text-gray-500 mt-1">创新纪录!</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">目标达成</span>
                <Award className="w-4 h-4 text-[#A5205F]" />
              </div>
              <p className="text-2xl font-black text-[#A5205F]">75%</p>
              <p className="text-xs text-green-600 mt-1">很棒!</p>
            </div>
          </div>

          {/* 学习时长趋势 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">近7天学习时长</h3>
            <div className="flex justify-between items-end h-32">
              {[65, 80, 45, 90, 70, 55, 85].map((height, i) => (
                <div key={i} className="flex flex-col items-center flex-1">
                  <div className="w-full flex items-end justify-center mb-2">
                    <div
                      className="w-6 bg-gradient-to-t from-[#0D5C54] to-[#A5205F] rounded-t"
                      style={{height: `${height}px`}}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">
                    {['一', '二', '三', '四', '五', '六', '日'][i]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 目标完成情况 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">目标完成情况</h3>
            <div className="space-y-3">
              {[
                {name: 'Python 基础', progress: 85, color: 'bg-[#0D5C54]'},
                {name: '算法练习', progress: 60, color: 'bg-[#A5205F]'},
                {name: '项目实战', progress: 40, color: 'bg-[#0D5C54]'}
              ].map((goal, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{goal.name}</span>
                    <span className="text-sm font-bold text-[#0D5C54]">{goal.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div
                      className={`h-full ${goal.color} rounded-full`}
                      style={{width: `${goal.progress}%`}}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端仪表盘方案 V2 - 日历热力图
const MobileDashboardV2 = () => {
  const days = Array.from({length: 35}, (_, i) => ({
    day: i + 1,
    intensity: Math.floor(Math.random() * 5)
  }));

  return (
    <IPhoneFrame variant="方案 2: 日历热力图">
      <div className="bg-white h-[700px] flex flex-col pb-8">
        <div className="p-6 bg-[#D4E8ED]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-black text-[#0D5C54]">学习日历</h2>
            <Calendar className="w-6 h-6 text-[#0D5C54]" />
          </div>
          <p className="text-sm text-gray-600">2024年10月</p>
        </div>

        <div className="flex-1 p-6 overflow-auto">
          {/* 热力图 */}
          <div className="mb-6">
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['日', '一', '二', '三', '四', '五', '六'].map((day, i) => (
                <div key={i} className="text-center text-xs text-gray-500 py-1">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map((item, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded flex items-center justify-center text-xs font-medium ${
                    item.intensity === 0 ? 'bg-gray-100 text-gray-400' :
                    item.intensity === 1 ? 'bg-[#D4E8ED] text-[#0D5C54]' :
                    item.intensity === 2 ? 'bg-[#A4D4CE] text-[#0D5C54]' :
                    item.intensity === 3 ? 'bg-[#0D5C54] text-white' :
                    'bg-[#A5205F] text-white'
                  }`}
                >
                  {item.day}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end mt-3 space-x-2 text-xs text-gray-500">
              <span>少</span>
              <div className="flex space-x-1">
                <div className="w-4 h-4 bg-gray-100 rounded"></div>
                <div className="w-4 h-4 bg-[#D4E8ED] rounded"></div>
                <div className="w-4 h-4 bg-[#0D5C54] rounded"></div>
                <div className="w-4 h-4 bg-[#A5205F] rounded"></div>
              </div>
              <span>多</span>
            </div>
          </div>

          {/* 本月统计 */}
          <div className="bg-[#F5F5F5] rounded-xl p-4">
            <h3 className="font-bold text-[#0D5C54] mb-3">本月统计</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">活跃天数</span>
                <span className="text-sm font-bold text-[#0D5C54]">22 天</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">最长连续</span>
                <span className="text-sm font-bold text-[#A5205F]">15 天</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">总学习时长</span>
                <span className="text-sm font-bold text-[#0D5C54]">48.5 小时</span>
              </div>
            </div>
          </div>

          {/* 成就徽章 */}
          <div className="mt-4 bg-gradient-to-br from-[#E8F542] to-[#D4E8ED] rounded-xl p-4">
            <h3 className="font-bold text-[#0D5C54] mb-3">本月成就</h3>
            <div className="flex justify-around">
              {['🏆', '⭐', '🔥', '📚'].map((emoji, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl mb-1">
                    {emoji}
                  </div>
                  <p className="text-xs text-[#6B7B7A]">成就{i + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

// 移动端仪表盘方案 V3 - 统计分析
const MobileDashboardV3 = () => {
  return (
    <IPhoneFrame variant="方案 3: 统计分析">
      <div className="bg-gradient-to-b from-[#E8D5E8] to-white h-[700px] flex flex-col pb-8">
        <div className="p-6">
          <h2 className="text-2xl font-black text-[#0D5C54] mb-1">数据分析</h2>
          <p className="text-sm text-gray-600">深入了解你的学习</p>
        </div>

        <div className="flex-1 px-6 overflow-auto space-y-4">
          {/* 总览卡片 */}
          <div className="bg-gradient-to-br from-[#0D5C54] to-[#1A5C45] rounded-2xl p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-white/80">累计学习时长</span>
              <TrendingUp className="w-5 h-5" />
            </div>
            <p className="text-4xl font-black mb-2">156.5 小时</p>
            <div className="flex items-center space-x-4 text-sm text-white/90">
              <span>本周: 12h</span>
              <span>本月: 48h</span>
            </div>
          </div>

          {/* 分类统计 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">学习内容分布</h3>
            <div className="space-y-3">
              {[
                {category: '视频学习', hours: 25, percent: 52, color: 'bg-[#0D5C54]'},
                {category: '编程练习', hours: 15, percent: 31, color: 'bg-[#A5205F]'},
                {category: '阅读文档', hours: 8, percent: 17, color: 'bg-[#1A5C45]'}
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{item.category}</span>
                    <span className="text-sm text-gray-500">{item.hours}h ({item.percent}%)</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{width: `${item.percent}%`}}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 学习效率分析 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">学习效率分析</h3>
            <div className="bg-[#F5F5F5] rounded-xl p-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-black text-[#0D5C54]">93%</p>
                  <p className="text-xs text-gray-500 mt-1">任务完成率</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-black text-[#A5205F]">8.5</p>
                  <p className="text-xs text-gray-500 mt-1">日均学习时长</p>
                </div>
              </div>
            </div>
          </div>

          {/* 时间段分布 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-[#0D5C54] mb-3">学习时段偏好</h3>
            <div className="space-y-2">
              {[
                {time: '早上 6-9点', value: 20},
                {time: '上午 9-12点', value: 35},
                {time: '下午 14-17点', value: 60},
                {time: '晚上 19-22点', value: 45}
              ].map((item, i) => (
                <div key={i} className="flex items-center">
                  <span className="text-xs text-gray-600 w-24">{item.time}</span>
                  <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden mx-2">
                    <div
                      className="h-full bg-gradient-to-r from-[#0D5C54] to-[#A5205F] rounded-full"
                      style={{width: `${item.value}%`}}
                    ></div>
                  </div>
                  <span className="text-xs font-semibold text-[#0D5C54] w-8">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* 排名对比 */}
          <div className="bg-[#E8F542] rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#6B7B7A] mb-1">你的排名</p>
                <p className="text-3xl font-black text-[#0D5C54]">TOP 15%</p>
              </div>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-[#A5205F]" />
              </div>
            </div>
            <p className="text-xs text-[#6B7B7A] mt-2">超越了 85% 的学习者!</p>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
};

export default GoalAchievementShowcase;
