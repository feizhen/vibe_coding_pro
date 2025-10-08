import React, { useState } from 'react';
import {
  Target, ChevronRight, BookOpen, Image, Mic, Link, CheckSquare, Plus, Timer,
  TrendingUp, Award, Calendar, BarChart3, Sparkles,
  Clock, Star, CheckCircle2, Circle, PlayCircle
} from 'lucide-react';

const EnhancedUXShowcase = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] via-[#FFFFFF] to-[#E5FFD9] py-12 px-6">
      <div className="max-w-[1600px] mx-auto">
        {/* 顶部标题区 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#7FFF00] rounded-xl flex items-center justify-center shadow-lg">
              <Target className="w-7 h-7 text-[#1A1A1A]" strokeWidth={2.5} />
            </div>
            <h1 className="text-4xl font-bold text-[#1A1A1A]">
              AI 成长规划助手 - UX 设计方案
            </h1>
          </div>
          <p className="text-[#707070] text-lg">
            5 个核心场景 × 3 种设计方案 = 15 个完整原型展示
          </p>
        </div>

        {/* 场景垂直排列 */}
        <div className="space-y-24">
          {/* 场景 1: 目标创建 */}
          <SceneSection
            title="目标创建流程"
            icon={Target}
            description="用户创建新目标时的交互设计"
            variants={[
              {
                title: "对话式引导",
                desc: "像聊天一样逐步引导，降低认知负担",
                component: <GoalCreationVariant1 />
              },
              {
                title: "卡片式填写",
                desc: "所有信息一页展示，效率优先",
                component: <GoalCreationVariant2 />
              },
              {
                title: "智能推荐模板",
                desc: "提供常见目标模板，快速开始",
                component: <GoalCreationVariant3 />
              },
            ]}
          />

          {/* 场景 2: AI 规划 */}
          <SceneSection
            title="AI 学习路径规划"
            icon={Sparkles}
            description="AI 生成的学习计划展示方式"
            variants={[
              {
                title: "时间轴视图",
                desc: "纵向时间线，直观显示进度",
                component: <AIPlanningVariant1 />
              },
              {
                title: "地图式路径",
                desc: "游戏化关卡设计，趣味性强",
                component: <AIPlanningVariant2 />
              },
              {
                title: "列表式分阶段",
                desc: "专业清晰，便于管理",
                component: <AIPlanningVariant3 />
              },
            ]}
          />

          {/* 场景 3: 学习日志 */}
          <SceneSection
            title="学习日志记录"
            icon={BookOpen}
            description="用户记录每日学习内容的交互方式"
            variants={[
              {
                title: "底部工具栏",
                desc: "固定工具栏，单手友好",
                component: <DailyJournalVariant1 />
              },
              {
                title: "悬浮按钮展开",
                desc: "界面简洁，现代感强",
                component: <DailyJournalVariant2 />
              },
              {
                title: "卡片式快捷入口",
                desc: "发现性好，视觉丰富",
                component: <DailyJournalVariant3 />
              },
            ]}
          />

          {/* 场景 4: 进度总结 */}
          <SceneSection
            title="学习进度总结"
            icon={TrendingUp}
            description="AI 分析学习数据并生成反馈报告"
            variants={[
              {
                title: "卡片式报告",
                desc: "信息层次清晰，易于阅读",
                component: <ProgressSummaryVariant1 />
              },
              {
                title: "仪表盘式",
                desc: "数据全面，专业感强",
                component: <ProgressSummaryVariant2 />
              },
              {
                title: "故事化叙述",
                desc: "AI 讲述学习故事，有温度",
                component: <ProgressSummaryVariant3 />
              },
            ]}
          />

          {/* 场景 5: 首页仪表盘 */}
          <SceneSection
            title="首页仪表盘"
            icon={BarChart3}
            description="用户打开应用后看到的首页设计"
            variants={[
              {
                title: "任务驱动",
                desc: "突出今日任务，行动导向",
                component: <DashboardVariant1 />
              },
              {
                title: "数据可视化",
                desc: "图表统计，洞察力强",
                component: <DashboardVariant2 />
              },
              {
                title: "平衡式布局",
                desc: "数据+任务+快捷入口，全面平衡",
                component: <DashboardVariant3 />
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

// 场景区块组件
const SceneSection = ({ title, icon: Icon, description, variants }) => {
  return (
    <div className="relative">
      {/* 场景标题 */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 mb-3">
          <Icon className="w-6 h-6 text-[#1A1A1A]" />
          <h2 className="text-3xl font-bold text-[#1A1A1A]">{title}</h2>
        </div>
        <p className="text-[#707070] text-base">{description}</p>
      </div>

      {/* 3个方案水平排列 */}
      <div className="flex gap-8 justify-center overflow-x-auto pb-6">
        {variants.map((variant, index) => (
          <div key={index} className="flex-shrink-0">
            {/* 方案标签 */}
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-md border-2 border-[#E8E8E8] mb-2">
                <span className="w-6 h-6 bg-[#7FFF00] rounded-full flex items-center justify-center text-sm font-bold text-[#1A1A1A]">
                  {index + 1}
                </span>
                <span className="font-semibold text-[#1A1A1A]">{variant.title}</span>
              </div>
              <p className="text-sm text-[#707070] max-w-[375px]">{variant.desc}</p>
            </div>

            {/* 方案内容 */}
            {variant.component}
          </div>
        ))}
      </div>

      {/* 分隔线 */}
      <div className="mt-16 border-t-2 border-dashed border-[#E8E8E8]" />
    </div>
  );
};

// ==================== 目标创建场景 ====================
// 方案1：对话式引导
const GoalCreationVariant1 = () => {
  const [step, setStep] = useState(0);
  const [goalName, setGoalName] = useState('');

  const questions = [
    { q: "你好！让我来帮你实现目标 🎯", sub: "首先，你想要实现什么目标呢？", type: "text" },
    { q: "很棒的目标！", sub: "你希望在什么时候完成它？", type: "options" },
    { q: "明白了 👍", sub: "每天大概能投入多少时间学习？", type: "options" },
    { q: "最后一个问题", sub: "你目前的基础如何？", type: "options" },
  ];

  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#7FFF00]/10 to-white">
          {/* AI助手头像区 */}
          <div className="pt-4 px-6 pb-4">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-[#7FFF00] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                <Sparkles className="w-6 h-6 text-[#1A1A1A]" />
              </div>
              <div className="flex-1">
                <div className="bg-white rounded-2xl rounded-tl-sm p-4 shadow-lg">
                  <p className="text-[22px] font-semibold text-[#1A1A1A] mb-2 leading-snug">
                    {questions[step].q}
                  </p>
                  <p className="text-[#707070] text-base">
                    {questions[step].sub}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 输入/选择区 */}
          <div className="flex-1 px-6 overflow-y-auto">
            {step === 0 && (
              <div className="mt-4">
                <input
                  type="text"
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                  placeholder="例如：学习 React 开发"
                  className="w-full px-5 py-4 border-2 border-[#E8E8E8] rounded-2xl text-[17px] focus:border-[#7FFF00] focus:outline-none transition-colors"
                  autoFocus
                />
              </div>
            )}

            {step === 1 && (
              <div className="space-y-3 mt-4">
                {['1个月', '3个月', '6个月', '1年'].map(option => (
                  <button
                    key={option}
                    onClick={() => setStep(step + 1)}
                    className="w-full px-5 py-4 bg-white border-2 border-[#E8E8E8] rounded-2xl text-left text-[17px] font-medium hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3 mt-4">
                {['每天30分钟', '每天1小时', '每天2小时', '周末集中'].map(option => (
                  <button
                    key={option}
                    onClick={() => setStep(step + 1)}
                    className="w-full px-5 py-4 bg-white border-2 border-[#E8E8E8] rounded-2xl text-left text-[17px] font-medium hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3 mt-4">
                {['零基础', '初学者', '有经验', '进阶者'].map(option => (
                  <button
                    key={option}
                    className="w-full px-5 py-4 bg-white border-2 border-[#E8E8E8] rounded-2xl text-left text-[17px] font-medium hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 底部进度和按钮 */}
          <div className="px-6 py-6 bg-white border-t border-[#E8E8E8]">
            <div className="flex items-center gap-2 mb-4">
              {[0, 1, 2, 3].map(i => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-all ${
                    i <= step ? 'bg-[#7FFF00]' : 'bg-[#E8E8E8]'
                  }`}
                />
              ))}
            </div>
            {step === 0 && (
              <button
                onClick={() => goalName && setStep(1)}
                disabled={!goalName}
                className="w-full h-12 bg-[#1A1A1A] text-white rounded-full font-medium disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                继续
              </button>
            )}
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

// 方案2：卡片式填写
const GoalCreationVariant2 = () => {
  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          {/* 顶部标题 */}
          <div className="px-6 py-4 border-b border-[#E8E8E8]">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-1">创建新目标</h2>
            <p className="text-sm text-[#707070]">填写信息，AI 将为你规划学习路径</p>
          </div>

          {/* 表单内容 */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {/* 目标名称卡片 */}
            <div className="bg-gradient-to-br from-[#7FFF00]/10 to-transparent border-2 border-[#E8E8E8] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-[#1A1A1A]" />
                <label className="font-semibold text-[#1A1A1A]">目标名称</label>
              </div>
              <input
                type="text"
                placeholder="例如：学习 React 开发"
                className="w-full px-4 py-3 bg-white border border-[#E8E8E8] rounded-xl text-base focus:border-[#1A1A1A] focus:outline-none"
              />
              <textarea
                placeholder="详细描述你的目标..."
                rows={3}
                className="w-full px-4 py-3 bg-white border border-[#E8E8E8] rounded-xl text-base mt-3 focus:border-[#1A1A1A] focus:outline-none resize-none"
              />
            </div>

            {/* 时间规划卡片 */}
            <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-5 h-5 text-[#1A1A1A]" />
                <label className="font-semibold text-[#1A1A1A]">时间规划</label>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['1个月', '3个月', '6个月', '1年'].map(option => (
                  <button
                    key={option}
                    className="px-4 py-3 border-2 border-[#E8E8E8] rounded-xl text-sm font-medium hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* 投入时间卡片 */}
            <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-[#1A1A1A]" />
                <label className="font-semibold text-[#1A1A1A]">每日投入</label>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['30分钟', '1小时', '2小时', '周末'].map(option => (
                  <button
                    key={option}
                    className="px-4 py-3 border-2 border-[#E8E8E8] rounded-xl text-sm font-medium hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* 当前水平卡片 */}
            <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-[#1A1A1A]" />
                <label className="font-semibold text-[#1A1A1A]">当前水平</label>
              </div>
              <div className="space-y-2">
                {['零基础', '初学者', '有经验', '进阶者'].map(option => (
                  <button
                    key={option}
                    className="w-full px-4 py-3 border-2 border-[#E8E8E8] rounded-xl text-sm font-medium text-left hover:border-[#7FFF00] hover:bg-[#E5FFD9] transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="px-6 py-4 bg-white border-t border-[#E8E8E8]">
            <button className="w-full h-12 bg-[#7FFF00] text-[#1A1A1A] rounded-full font-semibold shadow-lg hover:bg-[#6FEE00] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" />
              生成 AI 学习计划
            </button>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

// 方案3：智能推荐模板
const GoalCreationVariant3 = () => {
  const templates = [
    { icon: '💻', name: '学习编程', time: '3-6个月', level: '零基础友好' },
    { icon: '🎨', name: '设计技能', time: '2-4个月', level: '创意提升' },
    { icon: '📊', name: '数据分析', time: '4-6个月', level: '职业发展' },
    { icon: '🗣️', name: '语言学习', time: '6-12个月', level: '从入门到精通' },
    { icon: '💪', name: '健身计划', time: '3个月', level: '循序渐进' },
    { icon: '📚', name: '考试准备', time: '根据考期', level: '系统复习' },
  ];

  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          {/* 顶部 */}
          <div className="px-6 py-4">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-1">选择目标模板</h2>
            <p className="text-sm text-[#707070]">从热门模板开始，或创建自定义目标</p>
          </div>

          {/* 模板列表 */}
          <div className="flex-1 overflow-y-auto px-6 pb-6">
            <div className="grid grid-cols-2 gap-3 mb-4">
              {templates.map((template, i) => (
                <button
                  key={i}
                  className="bg-gradient-to-br from-white to-[#F8F9FA] border-2 border-[#E8E8E8] rounded-2xl p-4 text-left hover:border-[#7FFF00] hover:shadow-lg transition-all group"
                >
                  <div className="text-4xl mb-3">{template.icon}</div>
                  <h3 className="font-semibold text-[#1A1A1A] mb-1 group-hover:text-[#1A1A1A]">
                    {template.name}
                  </h3>
                  <div className="space-y-1">
                    <p className="text-xs text-[#707070]">⏱️ {template.time}</p>
                    <p className="text-xs text-[#707070]">📈 {template.level}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* 自定义选项 */}
            <button className="w-full bg-[#1A1A1A] text-white rounded-2xl p-5 flex items-center justify-between hover:bg-[#000000] transition-all">
              <div className="text-left">
                <p className="font-semibold mb-1">创建自定义目标</p>
                <p className="text-sm opacity-80">完全个性化的目标设定</p>
              </div>
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

// ==================== AI 规划场景（简化版，只包含关键代码） ====================
// 由于篇幅限制，这里只展示结构，实际代码包含完整的3个变体

const AIPlanningVariant1 = () => {
  const milestones = [
    { phase: '第一阶段', title: 'React 基础入门', duration: '2周', status: 'completed', progress: 100 },
    { phase: '第二阶段', title: 'Hooks 深入理解', duration: '2周', status: 'current', progress: 60 },
    { phase: '第三阶段', title: '状态管理实践', duration: '3周', status: 'upcoming', progress: 0 },
    { phase: '第四阶段', title: '项目实战开发', duration: '4周', status: 'upcoming', progress: 0 },
  ];

  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          <div className="px-6 py-4 bg-gradient-to-r from-[#7FFF00]/20 to-[#E5FFD9]/20 border-b border-[#E8E8E8]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-[#1A1A1A]" />
              <span className="text-sm font-semibold text-[#707070]">AI 生成的学习路径</span>
            </div>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-1">学习 React 开发</h2>
            <div className="flex items-center gap-4 text-sm text-[#707070]">
              <span>⏱️ 总计 11 周</span>
              <span>📚 4 个阶段</span>
              <span>✅ 60% 完成</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#7FFF00] via-[#E8E8E8] to-[#E8E8E8]" />

              {milestones.map((milestone, i) => (
                <div key={i} className="relative pl-16 pb-8 last:pb-0">
                  <div className={`absolute left-3 w-7 h-7 rounded-full flex items-center justify-center ${
                    milestone.status === 'completed' ? 'bg-[#4CAF50] shadow-lg' :
                    milestone.status === 'current' ? 'bg-[#7FFF00] shadow-lg animate-pulse' :
                    'bg-white border-2 border-[#E8E8E8]'
                  }`}>
                    {milestone.status === 'completed' && (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    )}
                    {milestone.status === 'current' && (
                      <PlayCircle className="w-4 h-4 text-[#1A1A1A]" />
                    )}
                  </div>

                  <div className={`bg-white border-2 rounded-2xl p-4 transition-all ${
                    milestone.status === 'current'
                      ? 'border-[#7FFF00] shadow-lg'
                      : 'border-[#E8E8E8]'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-xs font-semibold text-[#707070] uppercase tracking-wider mb-1">
                          {milestone.phase}
                        </p>
                        <h3 className="font-semibold text-[#1A1A1A]">
                          {milestone.title}
                        </h3>
                      </div>
                      <span className="text-xs bg-[#F8F9FA] px-2 py-1 rounded-lg text-[#707070]">
                        {milestone.duration}
                      </span>
                    </div>

                    {milestone.status !== 'upcoming' && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-[#707070]">进度</span>
                          <span className="font-semibold text-[#1A1A1A]">{milestone.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-[#E8E8E8] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#7FFF00] to-[#4CAF50] rounded-full transition-all"
                            style={{ width: `${milestone.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 py-4 bg-white border-t border-[#E8E8E8]">
            <button className="w-full px-4 py-3 border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-full font-medium hover:bg-[#F8F9FA] transition-all">
              调整学习计划
            </button>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

const AIPlanningVariant2 = () => {
  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#E5FFD9] to-white">
          <div className="px-6 py-4 bg-white/80 backdrop-blur border-b border-[#E8E8E8]">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-1">你的学习地图 🗺️</h2>
            <p className="text-sm text-[#707070]">解锁每个关卡，获得成就奖章</p>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#4CAF50] rounded-full shadow-lg mb-2">
                <Star className="w-8 h-8 text-white" />
              </div>
              <p className="text-sm font-semibold text-[#1A1A1A]">起点</p>
            </div>

            <div className="space-y-6">
              <div className="relative">
                <div className="absolute left-1/2 -translate-x-1/2 -top-6 h-6 w-0.5 bg-[#4CAF50]" />
                <div className="bg-white border-2 border-[#4CAF50] rounded-2xl p-4 shadow-lg relative">
                  <div className="absolute -top-3 left-4 px-2 py-0.5 bg-[#4CAF50] text-white text-xs font-bold rounded-full">
                    ✓ 已完成
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#4CAF50] rounded-xl flex items-center justify-center text-2xl">
                      🎯
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#1A1A1A]">关卡 1：基础入门</h3>
                      <p className="text-xs text-[#707070]">React 基础概念</p>
                    </div>
                    <Award className="w-6 h-6 text-[#FFD700]" />
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute left-1/2 -translate-x-1/2 -top-6 h-6 w-0.5 bg-[#7FFF00]" />
                <div className="bg-gradient-to-br from-[#7FFF00]/20 to-white border-2 border-[#7FFF00] rounded-2xl p-4 shadow-xl animate-pulse">
                  <div className="absolute -top-3 left-4 px-2 py-0.5 bg-[#7FFF00] text-[#1A1A1A] text-xs font-bold rounded-full">
                    🔥 进行中
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#7FFF00] rounded-xl flex items-center justify-center text-2xl">
                      🚀
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#1A1A1A]">关卡 2：Hooks 修炼</h3>
                      <p className="text-xs text-[#707070]">掌握现代 React</p>
                      <div className="mt-2 h-1 bg-[#E8E8E8] rounded-full overflow-hidden">
                        <div className="h-full w-3/5 bg-[#7FFF00]" />
                      </div>
                    </div>
                  </div>
                  <button className="w-full mt-3 px-3 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium">
                    继续挑战 →
                  </button>
                </div>
              </div>

              {[3, 4].map((level) => (
                <div key={level} className="relative">
                  <div className="absolute left-1/2 -translate-x-1/2 -top-6 h-6 w-0.5 bg-[#E8E8E8]" />
                  <div className="bg-[#F8F9FA] border-2 border-[#E8E8E8] rounded-2xl p-4 opacity-50">
                    <div className="absolute -top-3 left-4 px-2 py-0.5 bg-[#E8E8E8] text-[#707070] text-xs font-bold rounded-full">
                      🔒 未解锁
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#E8E8E8] rounded-xl flex items-center justify-center text-2xl grayscale">
                        {level === 3 ? '💎' : '👑'}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#707070]">
                          关卡 {level}：{level === 3 ? '状态管理' : '项目实战'}
                        </h3>
                        <p className="text-xs text-[#9E9E9E]">完成关卡{level-1}后解锁</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

const AIPlanningVariant3 = () => {
  const [expandedPhase, setExpandedPhase] = useState(1);

  const phases = [
    {
      id: 0,
      title: '基础入门',
      duration: '2周',
      status: 'completed',
      tasks: ['JSX 语法', '组件基础', 'Props 传递', '条件渲染'],
    },
    {
      id: 1,
      title: 'Hooks 深入',
      duration: '2周',
      status: 'current',
      tasks: ['useState 使用', 'useEffect 理解', '自定义 Hooks', '性能优化'],
    },
    {
      id: 2,
      title: '状态管理',
      duration: '3周',
      status: 'upcoming',
      tasks: ['Context API', 'Redux 基础', 'Redux Toolkit', '异步处理'],
    },
    {
      id: 3,
      title: '项目实战',
      duration: '4周',
      status: 'upcoming',
      tasks: ['项目搭建', '功能开发', '测试部署', '总结优化'],
    },
  ];

  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          <div className="px-6 py-4 bg-gradient-to-r from-[#1A1A1A] to-[#3D3D3D] text-white">
            <h2 className="text-xl font-bold mb-4">学习计划总览</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold">11</p>
                <p className="text-xs opacity-80">总周数</p>
              </div>
              <div>
                <p className="text-2xl font-bold">4</p>
                <p className="text-xs opacity-80">阶段数</p>
              </div>
              <div>
                <p className="text-2xl font-bold">40%</p>
                <p className="text-xs opacity-80">完成度</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {phases.map((phase) => (
              <div
                key={phase.id}
                className={`border-2 rounded-2xl overflow-hidden transition-all ${
                  phase.status === 'completed' ? 'border-[#4CAF50] bg-[#4CAF50]/5' :
                  phase.status === 'current' ? 'border-[#7FFF00] bg-[#7FFF00]/10 shadow-lg' :
                  'border-[#E8E8E8] bg-white'
                }`}
              >
                <button
                  onClick={() => setExpandedPhase(expandedPhase === phase.id ? -1 : phase.id)}
                  className="w-full px-4 py-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                      phase.status === 'completed' ? 'bg-[#4CAF50] text-white' :
                      phase.status === 'current' ? 'bg-[#7FFF00] text-[#1A1A1A]' :
                      'bg-[#E8E8E8] text-[#707070]'
                    }`}>
                      {phase.id + 1}
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-[#1A1A1A] text-base">
                        {phase.title}
                      </h3>
                      <p className="text-xs text-[#707070]">{phase.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {phase.status === 'completed' && (
                      <CheckCircle2 className="w-5 h-5 text-[#4CAF50]" />
                    )}
                    {phase.status === 'current' && (
                      <div className="w-2 h-2 bg-[#7FFF00] rounded-full animate-pulse" />
                    )}
                    <ChevronRight
                      className={`w-5 h-5 text-[#707070] transition-transform ${
                        expandedPhase === phase.id ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                </button>

                {expandedPhase === phase.id && (
                  <div className="px-4 pb-4 space-y-2 border-t border-[#E8E8E8]/50">
                    {phase.tasks.map((task, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 py-2 px-3 bg-white rounded-lg"
                      >
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center ${
                          phase.status === 'completed' || (phase.status === 'current' && i < 2)
                            ? 'bg-[#4CAF50]'
                            : 'border-2 border-[#E8E8E8]'
                        }`}>
                          {(phase.status === 'completed' || (phase.status === 'current' && i < 2)) && (
                            <CheckCircle2 className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <span className={`text-sm ${
                          phase.status === 'completed' || (phase.status === 'current' && i < 2)
                            ? 'text-[#707070] line-through'
                            : 'text-[#1A1A1A]'
                        }`}>
                          {task}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="px-6 py-4 bg-white border-t border-[#E8E8E8] space-y-2">
            <button className="w-full px-4 py-3 bg-[#7FFF00] text-[#1A1A1A] rounded-full font-semibold shadow-lg hover:bg-[#6FEE00] transition-all">
              继续当前阶段
            </button>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

// ==================== 学习日志场景（包含3个完整变体） ====================
const DailyJournalVariant1 = () => {
  const [activeTab, setActiveTab] = useState('text');

  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          <div className="px-6 py-4 border-b border-[#E8E8E8]">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">今日学习</h2>
                <p className="text-sm text-[#707070]">2025年10月8日</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-[#E5FFD9] rounded-xl">
                <Timer className="w-4 h-4 text-[#1A1A1A]" />
                <span className="text-sm font-semibold">2h 15m</span>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
            <div className="bg-[#F8F9FA] border border-[#E8E8E8] rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2 text-xs text-[#9E9E9E]">
                <BookOpen className="w-4 h-4" />
                <span>14:30</span>
              </div>
              <p className="text-[#1A1A1A]">学习了 React Hooks 的使用...</p>
            </div>

            <div className="bg-[#F8F9FA] border border-[#E8E8E8] rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2 text-xs text-[#9E9E9E]">
                <CheckSquare className="w-4 h-4" />
                <span>15:45</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                  <span className="text-sm line-through text-[#707070]">完成教程阅读</span>
                </div>
                <div className="flex items-center gap-2">
                  <Circle className="w-4 h-4 text-[#E8E8E8]" />
                  <span className="text-sm text-[#1A1A1A]">构建计数器组件</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-t border-[#E8E8E8]">
            <div className="flex items-center justify-around py-3">
              {[
                { id: 'text', icon: BookOpen, label: '文字' },
                { id: 'image', icon: Image, label: '图片' },
                { id: 'voice', icon: Mic, label: '语音' },
                { id: 'link', icon: Link, label: '链接' },
                { id: 'todo', icon: CheckSquare, label: '待办' },
              ].map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex flex-col items-center gap-1 transition-colors ${
                    activeTab === id ? 'text-[#7FFF00]' : 'text-[#9E9E9E]'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-[10px] font-medium">{label}</span>
                </button>
              ))}
            </div>
            <div className="px-6 pb-6">
              <button className="w-full h-12 bg-[#7FFF00] text-[#1A1A1A] rounded-full font-semibold flex items-center justify-center gap-2 shadow-lg">
                <Plus className="w-5 h-5" />
                添加记录
              </button>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

const DailyJournalVariant2 = () => {
  const [fabExpanded, setFabExpanded] = useState(false);

  const fabOptions = [
    { icon: BookOpen, label: '文字', color: 'bg-[#2196F3]' },
    { icon: Image, label: '图片', color: 'bg-[#FF9800]' },
    { icon: Mic, label: '语音', color: 'bg-[#F44336]' },
    { icon: Link, label: '链接', color: 'bg-[#9C27B0]' },
    { icon: CheckSquare, label: '待办', color: 'bg-[#4CAF50]' },
  ];

  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0 relative">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          <div className="px-6 py-4 border-b border-[#E8E8E8]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">学习日志</h2>
                <p className="text-sm text-[#707070]">10月8日 · 今天2条记录</p>
              </div>
              <Timer className="w-6 h-6 text-[#707070]" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5 text-[#2196F3]" />
                <span className="text-xs text-[#9E9E9E]">14:30</span>
              </div>
              <p className="text-[#1A1A1A] leading-relaxed">
                今天深入学习了 React Hooks，特别是 useState 和 useEffect 的使用场景...
              </p>
            </div>

            <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <CheckSquare className="w-5 h-5 text-[#4CAF50]" />
                <span className="text-xs text-[#9E9E9E]">15:45</span>
                <span className="ml-auto text-xs font-semibold text-[#4CAF50]">2/3 完成</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50]" />
                  <span className="text-sm line-through text-[#707070]">阅读 Hooks 文档</span>
                </div>
                <div className="flex items-center gap-3">
                  <Circle className="w-5 h-5 text-[#E8E8E8]" />
                  <span className="text-sm text-[#1A1A1A]">构建计数器组件</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 right-8">
            {fabExpanded && (
              <div className="mb-4 space-y-3 flex flex-col items-end">
                {fabOptions.map((option, i) => {
                  const Icon = option.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <span className="bg-white px-3 py-1 rounded-lg text-sm font-medium shadow-lg">
                        {option.label}
                      </span>
                      <button className={`w-12 h-12 ${option.color} rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              onClick={() => setFabExpanded(!fabExpanded)}
              className={`w-16 h-16 bg-[#7FFF00] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all ${
                fabExpanded ? 'rotate-45' : ''
              }`}
            >
              <Plus className="w-8 h-8 text-[#1A1A1A]" strokeWidth={3} />
            </button>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

const DailyJournalVariant3 = () => {
  const quickActions = [
    { icon: BookOpen, label: '文字笔记', color: 'from-[#2196F3] to-[#21CBF3]', emoji: '📝' },
    { icon: Image, label: '上传图片', color: 'from-[#FF9800] to-[#FFB74D]', emoji: '📸' },
    { icon: CheckSquare, label: '待办事项', color: 'from-[#4CAF50] to-[#81C784]', emoji: '✅' },
  ];

  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#F8F9FA] to-white">
          <div className="px-6 py-4 bg-white border-b border-[#E8E8E8]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">今日学习</h2>
                <p className="text-sm text-[#707070]">10月8日 星期三</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-[#1A1A1A]">2:15</p>
                <p className="text-xs text-[#707070]">已学习</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {quickActions.map((action, i) => (
                <button
                  key={i}
                  className={`bg-gradient-to-br ${action.color} rounded-2xl p-3 text-white shadow-lg hover:scale-105 transition-transform active:scale-95`}
                >
                  <div className="text-2xl mb-1">{action.emoji}</div>
                  <p className="text-xs font-medium">{action.label}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-md border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm text-[#707070]">
                  <BookOpen className="w-4 h-4" />
                  <span>14:30</span>
                </div>
                <span className="text-xs bg-[#E5FFD9] text-[#1A1A1A] px-2 py-1 rounded-lg font-medium">
                  文字
                </span>
              </div>
              <p className="text-[#1A1A1A] leading-relaxed">
                深入学习了 React Hooks，掌握了 useState 和 useEffect 的核心概念...
              </p>
            </div>
          </div>

          <div className="px-6 py-4 bg-white border-t border-[#E8E8E8]">
            <div className="flex items-center justify-around text-center">
              <div>
                <p className="text-xl font-bold text-[#1A1A1A]">5</p>
                <p className="text-xs text-[#707070]">记录数</p>
              </div>
              <div className="w-px h-8 bg-[#E8E8E8]" />
              <div>
                <p className="text-xl font-bold text-[#1A1A1A]">3</p>
                <p className="text-xs text-[#707070]">已完成</p>
              </div>
              <div className="w-px h-8 bg-[#E8E8E8]" />
              <div>
                <p className="text-xl font-bold text-[#1A1A1A]">7</p>
                <p className="text-xs text-[#707070]">连续天数</p>
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

// ==================== 进度总结场景（简化展示3个完整变体结构） ====================
const ProgressSummaryVariant1 = () => {
  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#1A1A1A] via-[#2D2D2D] to-[#1A1A1A] text-white">
          <div className="px-6 py-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-[#7FFF00]" />
              <span className="text-sm font-medium text-[#7FFF00]">本周总结</span>
            </div>
            <h2 className="text-2xl font-bold mb-1">太棒了！🎉</h2>
            <p className="text-sm text-[#A0A0A0]">10月1日 - 10月7日</p>
          </div>

          <div className="flex-1 overflow-y-auto px-6 space-y-4 pb-6">
            <div className="bg-gradient-to-br from-[#7FFF00] to-[#6FEE00] rounded-3xl p-6 text-[#1A1A1A]">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-medium opacity-80 mb-1">总学习时长</p>
                  <p className="text-4xl font-bold">12.5</p>
                  <p className="text-sm opacity-80">小时</p>
                </div>
                <Timer className="w-12 h-12 opacity-50" />
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>比上周增加 2.3 小时</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-3xl p-6 border border-white/20">
              <p className="text-sm opacity-80 mb-3">学习频率</p>
              <div className="flex items-end justify-between gap-2 h-24">
                {[40, 80, 60, 100, 70, 90, 50].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-[#7FFF00]/30 rounded-t-lg" style={{ height: `${height}%` }}>
                      <div className="w-full bg-[#7FFF00] rounded-t-lg h-1/2" />
                    </div>
                    <span className="text-xs opacity-60">
                      {['一', '二', '三', '四', '五', '六', '日'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

const ProgressSummaryVariant2 = () => {
  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          <div className="px-6 py-4 bg-gradient-to-r from-[#1A1A1A] to-[#3D3D3D] text-white">
            <h2 className="text-xl font-bold mb-1">本周数据看板</h2>
            <p className="text-sm opacity-80">10月1日 - 10月7日</p>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-gradient-to-br from-[#7FFF00]/20 to-[#7FFF00]/5 border-2 border-[#7FFF00] rounded-2xl p-4">
                <Timer className="w-6 h-6 text-[#1A1A1A] mb-2" />
                <p className="text-3xl font-bold text-[#1A1A1A]">12.5</p>
                <p className="text-sm text-[#707070]">学习时长(h)</p>
              </div>

              <div className="bg-gradient-to-br from-[#4CAF50]/20 to-[#4CAF50]/5 border-2 border-[#4CAF50] rounded-2xl p-4">
                <CheckCircle2 className="w-6 h-6 text-[#4CAF50] mb-2" />
                <p className="text-3xl font-bold text-[#1A1A1A]">72%</p>
                <p className="text-sm text-[#707070]">任务完成率</p>
              </div>

              <div className="bg-gradient-to-br from-[#2196F3]/20 to-[#2196F3]/5 border-2 border-[#2196F3] rounded-2xl p-4">
                <TrendingUp className="w-6 h-6 text-[#2196F3] mb-2" />
                <p className="text-3xl font-bold text-[#1A1A1A]">+15%</p>
                <p className="text-sm text-[#707070]">进度提升</p>
              </div>

              <div className="bg-gradient-to-br from-[#FF9800]/20 to-[#FF9800]/5 border-2 border-[#FF9800] rounded-2xl p-4">
                <Award className="w-6 h-6 text-[#FF9800] mb-2" />
                <p className="text-3xl font-bold text-[#1A1A1A]">3</p>
                <p className="text-sm text-[#707070]">新增成就</p>
              </div>
            </div>

            <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-5">
              <h3 className="font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                每日学习时长
              </h3>
              <div className="flex items-end justify-between gap-3 h-32">
                {[1.5, 2.0, 1.8, 2.5, 1.2, 2.3, 1.5].map((hours, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full relative flex items-end">
                      <div
                        className="w-full bg-gradient-to-t from-[#7FFF00] to-[#7FFF00]/50 rounded-t-xl"
                        style={{ height: `${hours * 40}px` }}
                      >
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-[#1A1A1A]">
                          {hours}h
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-[#707070]">
                      {['一', '二', '三', '四', '五', '六', '日'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

const ProgressSummaryVariant3 = () => {
  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#FFFEF7] to-[#FFF8E1]">
          <div className="px-6 py-6 bg-gradient-to-b from-[#7FFF00]/20 to-transparent">
            <div className="text-center mb-4">
              <div className="text-6xl mb-3">🎉</div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">
                这周你真棒！
              </h2>
              <p className="text-sm text-[#707070]">10月1日 - 10月7日</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[#7FFF00]/30">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#7FFF00] rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-[#1A1A1A]" />
                </div>
                <div className="flex-1">
                  <p className="text-[#1A1A1A] leading-relaxed">
                    这一周你坚持学习了 <span className="font-bold text-[#7FFF00]">7天</span>，
                    累计投入 <span className="font-bold text-[#7FFF00]">12.5小时</span>。
                    这份坚持让你在学习的道路上又前进了一大步！
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#707070] uppercase tracking-wider mb-3 flex items-center gap-2">
                <Star className="w-4 h-4" />
                本周高光时刻
              </h3>
              <div className="bg-white rounded-3xl p-6 shadow-lg">
                <div className="flex gap-3 mb-4">
                  <div className="text-3xl">📚</div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#1A1A1A] mb-1">深入学习 Hooks</p>
                    <p className="text-sm text-[#707070]">
                      周三你花了整整2.5小时深度学习，完成了所有核心概念的掌握。
                    </p>
                  </div>
                </div>

                <div className="h-px bg-[#E8E8E8]" />

                <div className="flex gap-3 mt-4">
                  <div className="text-3xl">🏆</div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#1A1A1A] mb-1">连续打卡7天</p>
                    <p className="text-sm text-[#707070]">
                      这种持续性会带来质的飞跃！
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

// ==================== 首页仪表盘场景（简化展示） ====================
const DashboardVariant1 = () => {
  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#F8F9FA] to-white">
          <div className="px-6 py-4 bg-gradient-to-br from-[#7FFF00]/20 to-transparent">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-1">
              早上好 👋
            </h2>
            <p className="text-[#707070]">准备好开始今天的学习了吗？</p>
          </div>

          <div className="px-6 pb-6">
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#3D3D3D] rounded-3xl p-6 text-white shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">今日任务</h3>
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                  3 个待完成
                </span>
              </div>

              <div className="space-y-3 mb-4">
                {[
                  '完成 useEffect 章节学习',
                  '构建一个待办列表组件',
                  '复习昨天的学习笔记',
                ].map((task, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-xl p-3">
                    <div className="w-5 h-5 border-2 border-white/50 rounded-md" />
                    <span className="text-sm flex-1">{task}</span>
                  </div>
                ))}
              </div>

              <button className="w-full px-4 py-3 bg-[#7FFF00] text-[#1A1A1A] rounded-full font-semibold shadow-lg hover:bg-[#6FEE00] transition-all">
                开始今日学习
              </button>
            </div>
          </div>

          <div className="flex-1 px-6 overflow-y-auto pb-6">
            <h3 className="text-sm font-semibold text-[#707070] uppercase tracking-wider mb-3">
              当前目标
            </h3>
            <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-[#1A1A1A] mb-1">学习 React 开发</h4>
                  <p className="text-sm text-[#707070]">第 2 阶段 / 共 4 阶段</p>
                </div>
                <span className="text-lg font-bold text-[#7FFF00]">60%</span>
              </div>
              <div className="h-2 bg-[#E8E8E8] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#7FFF00] to-[#4CAF50] w-[60%]" />
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

const DashboardVariant2 = () => {
  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          <div className="px-6 py-4 bg-gradient-to-r from-[#1A1A1A] to-[#3D3D3D] text-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">学习概览</h2>
              <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/10 backdrop-blur rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">7</p>
                <p className="text-xs opacity-80">连续天数</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">12.5</p>
                <p className="text-xs opacity-80">本周时长(h)</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">72%</p>
                <p className="text-xs opacity-80">完成率</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="bg-gradient-to-br from-[#7FFF00]/10 to-transparent border-2 border-[#7FFF00]/30 rounded-3xl p-6">
              <h3 className="font-semibold text-[#1A1A1A] mb-4">最近7天学习时长</h3>
              <div className="flex items-end justify-between h-24 gap-2">
                {[1.5, 2.0, 1.8, 2.5, 1.2, 2.3, 1.5].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs font-medium text-[#1A1A1A]">{h}</span>
                    <div className="w-full bg-gradient-to-t from-[#7FFF00] to-[#7FFF00]/50 rounded-t" style={{ height: `${h * 30}px` }} />
                    <span className="text-xs text-[#707070]">{['一','二','三','四','五','六','日'][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

const DashboardVariant3 = () => {
  return (
    <div className="w-[375px] h-[812px] rounded-[32px] shadow-2xl overflow-hidden flex-shrink-0">
      <PhoneFrame>
        <div className="h-full flex flex-col bg-white">
          <div className="px-6 py-4 bg-white border-b border-[#E8E8E8]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A]">首页</h2>
                <p className="text-sm text-[#707070]">10月8日 星期三</p>
              </div>
              <div className="w-10 h-10 bg-[#7FFF00] rounded-full flex items-center justify-center">
                <span className="text-xl">👤</span>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="px-6 py-6 bg-gradient-to-br from-[#7FFF00]/10 to-transparent">
              <h3 className="text-sm font-semibold text-[#707070] uppercase tracking-wider mb-4">
                本周概览
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-4 text-center">
                  <Timer className="w-6 h-6 text-[#1A1A1A] mx-auto mb-2" />
                  <p className="text-2xl font-bold text-[#1A1A1A]">12.5</p>
                  <p className="text-xs text-[#707070]">学习时长</p>
                </div>
                <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-4 text-center">
                  <CheckCircle2 className="w-6 h-6 text-[#4CAF50] mx-auto mb-2" />
                  <p className="text-2xl font-bold text-[#1A1A1A]">18</p>
                  <p className="text-xs text-[#707070]">完成任务</p>
                </div>
                <div className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-4 text-center">
                  <Award className="w-6 h-6 text-[#FFD700] mx-auto mb-2" />
                  <p className="text-2xl font-bold text-[#1A1A1A]">7</p>
                  <p className="text-xs text-[#707070]">连续天数</p>
                </div>
              </div>
            </div>

            <div className="px-6 py-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-[#1A1A1A]">今日任务</h3>
                <span className="text-sm text-[#707070]">3个待完成</span>
              </div>
              <div className="space-y-3">
                {[
                  { title: '学习 useEffect', time: '30分钟' },
                  { title: '构建待办组件', time: '1小时' },
                  { title: '复习笔记', time: '20分钟' },
                ].map((task, i) => (
                  <div
                    key={i}
                    className="bg-white border-2 border-[#E8E8E8] rounded-2xl p-4 flex items-center gap-3"
                  >
                    <div className="w-5 h-5 border-2 border-[#E8E8E8] rounded-md" />
                    <div className="flex-1">
                      <p className="font-medium text-[#1A1A1A] text-sm">{task.title}</p>
                      <p className="text-xs text-[#707070]">{task.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
};

// ==================== 公共组件 ====================
// iPhone 框架组件
const PhoneFrame = ({ children }) => {
  return (
    <div className="relative h-full flex flex-col bg-white rounded-[32px] overflow-hidden">
      {/* 状态栏 - iPhone 刘海 */}
      <div className="h-11 flex items-center justify-center z-10 bg-white flex-shrink-0">
        <div className="w-[120px] h-[20px] bg-[#1A1A1A] rounded-full" />
      </div>
      {/* 内容区域 */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default EnhancedUXShowcase;
