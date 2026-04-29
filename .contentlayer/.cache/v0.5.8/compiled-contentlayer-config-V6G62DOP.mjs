// contentlayer.config.ts
import { defineDocumentType, makeSource } from "contentlayer2/source-files";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
var Post = defineDocumentType(() => ({
  name: "Post",
  filePathPattern: `**/*.{md,mdx}`,
  // 扫描所有 .md 或 .mdx 后缀的文件
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    date: { type: "date", required: true },
    category: { type: "string", required: true },
    // 文章分类，用于分类检索
    summary: { type: "string", required: true },
    // 文章摘要
    image: { type: "string", required: false }
    // 文章封面图（可选）
  },
  computedFields: {
    // 自动根据文件名生成文章的 URL 路径
    url: {
      type: "string",
      resolve: (post) => `/blog/${post._raw.flattenedPath}`
    },
    // 提取文件名作为 slug (标识符)
    slug: {
      type: "string",
      resolve: (post) => post._raw.flattenedPath
    }
  }
}));
var contentlayer_config_default = makeSource({
  contentDirPath: "posts",
  // 你的文章将存放在项目根目录的 posts 文件夹下
  documentTypes: [Post],
  mdx: {
    // 这里的插件负责处理 Markdown 转换
    rehypePlugins: [
      rehypeSlug,
      // 为标题自动生成 ID，用于目录跳转
      [
        rehypeAutolinkHeadings,
        // 为标题添加可点击的锚点链接
        {
          properties: {
            className: ["subheading-anchor"],
            ariaLabel: "Link to section"
          }
        }
      ],
      [
        rehypePrettyCode,
        // 代码高亮插件，让你的代码块像 VS Code 一样漂亮
        {
          theme: "one-dark-pro"
        }
      ]
    ]
  }
});
export {
  Post,
  contentlayer_config_default as default
};
//# sourceMappingURL=compiled-contentlayer-config-V6G62DOP.mjs.map
