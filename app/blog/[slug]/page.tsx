import { allPosts } from "contentlayer/generated";
import { notFound } from "next/navigation";
import { useMDXComponent } from "next-contentlayer2/hooks";
import { format, parseISO } from "date-fns";
import Link from "next/link";
import { ChevronLeft, Calendar, Tag, Clock } from "lucide-react";

/**
 * MDX 内容渲染组件
 */
const MdxContent = ({ code }: { code: string }) => {
  const Component = useMDXComponent(code);
  return <Component />;
};

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const post = allPosts.find((p) => p._raw.flattenedPath === decodedSlug);

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-white dark:bg-black py-20 px-6 transition-colors duration-500 overflow-x-hidden text-black dark:text-white">
      {/* 呼吸光晕背景 */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      <div className="max-w-3xl mx-auto">
        {/* 返回按钮 */}
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white mb-12 transition-colors group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Garden
        </Link>

        {/* 文章头部信息 */}
        <header className="mb-16">
          <div className="flex items-center gap-6 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 mb-6">
            <span className="flex items-center gap-2">
              <Tag className="w-3 h-3 text-cyan-500" /> {post.category}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-3 h-3 text-emerald-500" /> {format(parseISO(post.date), "yyyy.MM.dd")}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-8 italic">
            {post.title}
          </h1>
          
          <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed border-l-4 border-gray-100 dark:border-neutral-900 pl-6 py-2">
            {post.summary}
          </p>
        </header>

        {/* 正文区域 - 使用 Tailwind Typography (prose) 样式 */}
        <div className="prose prose-neutral dark:prose-invert max-w-none 
          prose-headings:font-black prose-headings:tracking-tighter prose-headings:italic
          prose-p:text-gray-600 dark:prose-p:text-gray-400 prose-p:leading-relaxed prose-p:font-light
          prose-a:text-cyan-500 prose-a:no-underline hover:prose-a:underline
          prose-code:text-cyan-600 dark:prose-code:text-cyan-400 prose-code:bg-gray-100 dark:prose-code:bg-neutral-900 prose-code:px-1 prose-code:rounded
          prose-pre:bg-neutral-950 prose-pre:border prose-pre:border-white/5
          pb-32">
          <MdxContent code={post.body.code} />
        </div>

        {/* 页脚装饰 */}
        <footer className="pt-16 border-t border-gray-100 dark:border-neutral-900 text-center text-gray-300 dark:text-neutral-800 text-[10px] font-mono uppercase tracking-[0.5em]">
          Thought stream terminated.
        </footer>
      </div>
    </article>
  );
}

/**
 * 告诉 Next.js 提前生成这些静态页面，速度极快
 */
export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post._raw.flattenedPath,
  }));
}
