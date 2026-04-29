"use client";

import { useState } from "react";
import Link from "next/link";
import { allPosts } from "contentlayer/generated";
import { compareDesc, format, parseISO } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, Calendar, ArrowRight, ChevronLeft } from "lucide-react";

export default function BlogPage() {
  // 1. 获取所有文章并按日期降序排列
  const posts = allPosts.sort((a, b) =>
    compareDesc(newISO(a.date), newISO(b.date))
  );

  // 2. 提取所有唯一的分类
  const categories = ["全部", ...Array.from(new Set(posts.map((post) => post.category)))];
  const [activeCategory, setActiveCategory] = useState("全部");

  // 3. 过滤文章逻辑
  const filteredPosts = activeCategory === "全部" 
    ? posts 
    : posts.filter((post) => post.category === activeCategory);

  return (
    <main className="min-h-screen bg-white dark:bg-black p-8 md:p-24 transition-colors duration-500 overflow-x-hidden text-black dark:text-white">
      <div className="max-w-5xl mx-auto relative">
        
        {/* 返回主页按钮 */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white mb-12 transition-colors group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Index
        </Link>

        {/* 标题区域与呼吸光晕 */}
        <header className="mb-20 relative">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-full blur-[100px] animate-pulse -z-10"></div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-6 italic"
          >
            GARDEN
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 dark:text-gray-500 text-lg font-light tracking-wide uppercase"
          >
            记录思考、技术与设计的数字足迹
          </motion.p>
        </header>

        {/* 分类过滤栏 - 极简黑白 */}
        <div className="flex flex-wrap gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "border border-gray-200 dark:border-neutral-800 text-gray-400 hover:border-black dark:hover:border-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 文章列表 - 极简排版 */}
        <div className="grid gap-12 grid-cols-1">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post._id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative border-b border-gray-100 dark:border-neutral-900 pb-12"
              >
                <div className="flex items-center gap-6 mb-4 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">
                  <span className="flex items-center gap-2">
                    <Tag className="w-3 h-3" /> {post.category}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> {format(parseISO(post.date), "yyyy.MM.dd")}
                  </span>
                </div>

                <Link href={post.url}>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:translate-x-2 transition-transform duration-300">
                    {post.title}
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed mb-6 max-w-3xl font-light">
                    {post.summary}
                  </p>
                </Link>

                <Link 
                  href={post.url}
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em] hover:gap-4 transition-all"
                >
                  Read Story {"->"}
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filteredPosts.length === 0 && (
          <div className="py-32 text-center text-gray-300 dark:text-neutral-800 font-mono text-xs tracking-widest uppercase">
            Searching for signals...
          </div>
        )}
      </div>

      <footer className="mt-32 pb-16 text-center text-gray-300 dark:text-neutral-900 text-[10px] font-mono uppercase tracking-[0.5em]">
        End of Stream
      </footer>
    </main>
  );
}

function newISO(date: string) {
  try {
    return parseISO(date);
  } catch (e) {
    return new Date();
  }
}
