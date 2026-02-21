/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Giscus from '@giscus/react';
import { Mail, Briefcase, User, FolderOpen, MessageSquare, ChevronDown, ShoppingCart, Send, UserCircle } from 'lucide-react';
import { NAV_ITEMS, EXPERIENCE, PROJECTS } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-fit max-w-3xl px-4">
        <div className="bg-white border-2 border-black rounded-2xl p-1 flex items-center justify-center gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{ 
                    backgroundColor: activeTab === item.id ? item.color : 'transparent',
                    color: activeTab === item.id ? (item.id === 'portfolio' ? 'black' : 'white') : '#71717a'
                  }}
                  className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap border-2 ${activeTab === item.id ? 'border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'border-transparent hover:bg-zinc-100'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 ml-2 shrink-0">
            <button 
              className="bg-black text-white p-2.5 rounded-xl border-2 border-black hover:bg-zinc-800 transition-colors"
              onClick={() => setShowContact(true)}
            >
              <Mail size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowContact(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="neo-brutal-card p-8 max-w-md w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-black mb-6 flex items-center gap-2">
                <Mail className="w-6 h-6" /> 联系方式
              </h3>
              <div className="space-y-4 text-lg">
                <div className="flex items-center gap-3">
                  <span className="font-bold">手机号：</span>
                  <a href="tel:18161659515" className="hover:text-blue-600">18161659515</a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold">微信号：</span>
                  <span className="select-all">18161659515</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold">邮箱：</span>
                  <a href="mailto:3172445230@qq.com" className="hover:text-blue-600">3172445230@qq.com</a>
                </div>
              </div>
              <button
                className="neo-brutal-button-black mt-8 w-full justify-center"
                onClick={() => setShowContact(false)}
              >
                关闭
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-32 px-4 max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.section
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 gap-12 items-center py-12"
            >
              <div>
                <h1 className="text-6xl md:text-8xl font-black leading-tight mb-6">
                  我是 <span className="highlight-pink">澡盆</span>
                  <br />
                  一个喜欢空想的<span className="highlight-blue">实干家</span>
                </h1>
                <p className="text-zinc-500 text-lg mb-8 max-w-md">
                  2026届本科毕业于中南民族大学新闻传播学
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="neo-brutal-button-black" onClick={() => setShowContact(true)}>
                    <Mail size={20} /> 联系我
                  </button>
                  <button className="neo-brutal-button-white" onClick={() => setActiveTab('portfolio')}>
                    <FolderOpen size={20} /> 查看作品
                  </button>
                </div>
              </div>
              <div className="relative">
                <div className="bg-[#FFD93D] border-4 border-black rounded-[40px] overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] aspect-square flex items-end justify-center">
                  <img 
                    src="/avatar.jpg" 
                    alt="ZhaoPeng" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.section>
          )}

          {activeTab === 'about' && (
            <motion.section
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 gap-12 items-center py-12"
            >
              <div className="order-2 md:order-1">
                <div className="bg-[#FF6B81] border-4 border-black rounded-full overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] aspect-square flex items-center justify-center">
                  <img 
                    src="/2.jpg" 
                    alt="About Me" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-5xl font-black mb-6">
                  关于我的 <br />
                  <span className="highlight-blue">更多细节~</span>
                </h2>
                <p className="text-zinc-500 mb-8">
                  <strong>获奖经历：</strong><br />
                  大广节学院奖2024秋季征集大赛全国第六（策划案赛道）<br />
                  第十六届广告艺术大赛策划案类湖北省三等奖<br />
                  CRA市场调查与分析大赛湖北省一等奖（中国商业统计学会主办）<br />
                  “挑战杯”哲学社会科学类社会调查报告湖北省三等奖（专业学科A类赛事）
                </p>
                <div className="space-y-6 mb-8">
                  <div className="flex gap-4">
                    <div className="w-6 h-6 bg-blue-500 border-2 border-black rounded-md shrink-0 mt-1"></div>
                    <div>
                      <h4 className="font-black text-xl">4段实习经历</h4>
                      <p className="text-zinc-500">从初创公司到上市公司，每一段实习经历都倾注了我的热情与专业</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-6 h-6 bg-pink-500 border-2 border-black rounded-md shrink-0 mt-1"></div>
                    <div>
                      <h4 className="font-black text-xl">10+ 成功项目</h4>
                      <p className="text-zinc-500">参与并策划过众多落地项目，积累了丰富的实战经验，能够应对各种复杂的需求，配合团队协作</p>
                    </div>
                  </div>
                </div>
                <button className="neo-brutal-button-black" onClick={() => setActiveTab('experience')}>
                  <User size={20} /> 更多关于我
                </button>
              </div>
            </motion.section>
          )}

          {activeTab === 'experience' && (
            <motion.section
              key="experience"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-black text-white rounded-[40px] p-8 md:p-16 my-12"
            >
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-5xl font-black mb-6">
                    看看我的 <br />
                    <span className="highlight-blue">过往经历</span>
                  </h2>
                  <p className="text-zinc-400 mb-8">
                    我的职业生涯充满了挑战与成长，每一段经历都让我成为更好的自己，无限进步！
                  </p>
                  <button className="neo-brutal-button-white">
                    <Briefcase size={20} /> 查看完整简历
                  </button>
                </div>
                <div className="h-[600px] overflow-y-auto pr-4 space-y-6 scrollbar-thin scrollbar-thumb-white scrollbar-track-transparent">
                  {EXPERIENCE.map((exp, i) => (
                    <div key={i} className="bg-white text-black border-2 border-black rounded-2xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] shrink-0">
                      <div className="p-4 border-b-2 border-black flex justify-between items-center">
                        <span className="font-bold">{exp.period}</span>
                        <div className="w-8 h-8 bg-blue-500 border-2 border-black rounded-full flex items-center justify-center text-white">
                          {exp.icon}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-black mb-2">{exp.role}</h3>
                        <p className="text-zinc-500">{exp.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {activeTab === 'portfolio' && (
            <motion.section
              key="portfolio"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-12"
            >
              <div className="text-center mb-16">
                <h2 className="text-5xl font-black mb-4">
                  <span className="highlight-yellow">我的作品</span>
                </h2>
              </div>
              <div className="space-y-12">
                {PROJECTS.map((project, i) => (
                  <div key={i} className="neo-brutal-card overflow-hidden flex flex-col md:flex-row">
                    <div className="p-8 md:p-12 flex-1">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 bg-indigo-500 border-2 border-black rounded-full"></div>
                        <span className="font-black text-xl">作品集</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {Array.isArray(project.category) ? (
                          project.category.map((cat, idx) => (
                            <span key={idx} className="inline-block bg-black text-white px-3 py-1 rounded-full text-xs font-bold">
                              {cat}
                            </span>
                          ))
                        ) : (
                          <span className="inline-block bg-black text-white px-3 py-1 rounded-full text-xs font-bold">
                            {project.category}
                          </span>
                        )}
                      </div>
                      <h3 className="text-3xl font-black mb-4">{project.title}</h3>
                      <p className="text-zinc-500 mb-8">{project.description}</p>
                      <button 
                          className="font-black flex items-center gap-2 hover:underline"
                          onClick={() => window.open(project.link, '_blank')}
                        >
                          点击查看 <ChevronDown size={16} className="-rotate-90" />
                        </button>
                    </div>
                    <div className="flex-1 bg-indigo-500 p-8 flex items-center justify-center">
                      <div className="bg-white border-4 border-black rounded-2xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full max-w-sm cursor-pointer hover:scale-105 transition-transform" onClick={() => window.open(project.link, '_blank')}>
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-auto rounded-lg border-2 border-black"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {activeTab === 'guestbook' && (
            <motion.section
              key="guestbook"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-12 max-w-3xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-5xl font-black mb-4">
                  留下你的 <span className="highlight-pink">留言</span>
                </h2>
                <p className="text-zinc-500">你要一起跳舞吗~快来打个招呼或者留下你的反馈</p>
              </div>

              <div className="neo-brutal-card p-8 mb-12 h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-black scrollbar-track-transparent">
                <Giscus
                  id="comments"
                  repo="raizor717-stack/my-comments"
                  repoId="R_kgDORVY8dA"
                  category="Announcements"
                  categoryId="DIC_kwDORVY8dM4C26rW"
                  mapping="pathname"
                  strict="0"
                  reactionsEnabled="1"
                  emitMetadata="0"
                  inputPosition="top"
                  theme="preferred_color_scheme"
                  lang="zh-CN"
                  loading="lazy"
                />
                <div className="text-center text-sm text-zinc-400 mt-8 border-t-2 border-dashed border-zinc-200 pt-4">
                  <p>⚠️ 留言板配置说明：</p>
                  <p>1. 访问 <a href="https://giscus.app/zh-CN" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">giscus.app</a></p>
                  <p>2. 配置你的 GitHub 仓库（需公开并开启 Discussions）</p>
                  <p>3. 将生成的配置信息填入 App.tsx 中的 Giscus 组件属性中</p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-black mt-20 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border-4 border-black rounded-full flex items-center justify-center font-black text-xl">
              O
            </div>
            <span className="font-black text-xl">ZhaoPeng</span>
          </div>
          <div className="flex gap-8 font-bold text-zinc-500 mx-auto tracking-widest text-lg">
            个人信条：没有无用的体验只有未被链接的价值
          </div>
          <p className="text-zinc-400 font-medium">© 2024 ZhaoPeng. 保留所有权利。</p>
        </div>
      </footer>
    </div>
  );
}
