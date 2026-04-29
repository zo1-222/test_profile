import { allPosts } from "contentlayer/generated";
import { compareDesc } from "date-fns";
import NumberTicker from "@/components/number-ticker";
import Card3D from "@/components/card-3d";
import { Rocket, BookOpen, GitBranch, MessageSquare, Cpu, Globe, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  // 获取最新的一篇文章
  const latestPost = allPosts.sort((a, b) =>
    compareDesc(new Date(a.date), new Date(b.date))
  )[0];

  return (
    <main className="min-h-screen flex flex-col items-center p-8 md:p-24 bg-white dark:bg-black transition-theme overflow-x-hidden text-black dark:text-white">
      
      {/* 顶部导航占位 */}
      <nav className="z-20 w-full max-w-6xl flex justify-between items-center mb-20 font-mono text-[10px] tracking-[0.3em] uppercase opacity-40">
        <Link href="/" className="hover:opacity-100 transition-opacity">Index</Link>
        <div className="flex gap-8">
          <Link href="/blog" className="hover:opacity-100 transition-opacity">Garden</Link>
          <a href="https://github.com" target="_blank" className="hover:opacity-100 transition-opacity">Github</a>
        </div>
      </nav>

      {/* 核心英雄区 (Hero) */}
      <section className="relative flex flex-col items-center justify-center mb-32 z-10 text-center">
        <div className="absolute -inset-20 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-full blur-[120px] animate-pulse -z-10"></div>
        
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter italic mb-4">
          FUTURE
        </h1>

        <div className="flex items-center gap-3 text-lg md:text-xl font-mono text-gray-400 dark:text-gray-500 tracking-[0.4em] uppercase">
          <span>Core</span>
          <NumberTicker value={2026} startValue={2000} className="text-black dark:text-white font-bold" />
        </div>
      </section>

      {/* Bento Grid 布局 */}
      <section className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
        
        {/* 1. 最新文章卡片 (跨两列) */}
        <div className="md:col-span-2">
          <Card3D className="w-full h-full">
            <div className="flex flex-col justify-between p-8 bg-white dark:bg-neutral-900 h-full rounded-2xl group">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-black dark:bg-white rounded-xl text-white dark:text-black">
                  <BookOpen className="w-6 h-6" />
                </div>
                <Link href="/blog" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                  All Posts
                </Link>
              </div>
              <div>
                <p className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest mb-2">Latest Publication</p>
                <h2 className="text-3xl font-bold mb-4 line-clamp-1 group-hover:text-cyan-500 transition-colors">
                  {latestPost?.title || "暂无文章"}
                </h2>
                <Link href={latestPost?.url || "/blog"} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                  Read Article <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Card3D>
        </div>

        {/* 2. 状态卡片 */}
        <Card3D>
          <div className="flex flex-col justify-between p-8 bg-white dark:bg-neutral-900 h-full rounded-2xl">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest">Current Status</span>
            </div>
            <p className="text-xl font-bold leading-tight">
              探索 AI 与 <br />前端艺术的边界
            </p>
            <div className="text-[10px] font-mono text-gray-400">LOC: 121.47, 31.23</div>
          </div>
        </Card3D>

        {/* 3. 技能卡片 */}
        <Card3D>
          <div className="flex flex-col justify-between p-8 bg-white dark:bg-neutral-900 h-full rounded-2xl overflow-hidden relative group">
             <Cpu className="absolute -right-4 -bottom-4 w-32 h-32 text-gray-50 dark:text-neutral-800 -z-10 group-hover:text-cyan-500/10 transition-colors" />
             <span className="text-[10px] font-bold uppercase tracking-widest mb-4">Tech Stack</span>
             <div className="flex flex-wrap gap-2">
                {["Next.js", "React", "TS", "Tailwind", "Motion"].map(s => (
                  <span key={s} className="px-3 py-1 bg-gray-100 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-md text-[10px] font-bold">{s}</span>
                ))}
             </div>
          </div>
        </Card3D>

        {/* 4. 项目快速访问 (跨两列) */}
        <div className="md:col-span-2">
          <Card3D className="w-full h-full">
            <div className="flex items-center justify-between p-8 bg-white dark:bg-neutral-900 h-full rounded-2xl">
              <div className="max-w-[60%]">
                <Rocket className="w-8 h-8 mb-6 text-black dark:text-white" />
                <h3 className="text-2xl font-bold mb-2">核心工程库</h3>
                <p className="text-sm text-gray-400 font-light">沉淀 10+ 生产级开源组件，助力快速构建极致体验。</p>
              </div>
              <div className="h-full border-l border-gray-100 dark:border-neutral-800 pl-8 flex flex-col justify-center">
                 <div className="text-4xl font-black italic">120+</div>
                 <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Stars</div>
              </div>
            </div>
          </Card3D>
        </div>

      </section>

      {/* 页脚 */}
      <footer className="mt-40 pb-12 flex flex-col items-center gap-6">
        <div className="flex gap-8">
          <GitBranch className="w-5 h-5 text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer" />
          <MessageSquare className="w-5 h-5 text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer" />
          <Globe className="w-5 h-5 text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer" />
        </div>
        <p className="text-[10px] font-mono uppercase tracking-[0.5em] text-gray-300 dark:text-neutral-800">
          Designed by Future &copy; 2026
        </p>
      </footer>
    </main>
  );
}
