"use client";

import { useRouter } from "next/navigation";
import { RouterProvider } from "@heroui/react";

/**
 * Providers 组件：作为客户端组件的“容器”
 * 
 * 修复：
 * 在最新的 HeroUI/NextUI 版本中，RouterProvider 需要一个 navigate 属性
 * 我们通过 Next.js 的 useRouter 来提供这个导航能力，
 * 这样 UI 组件库内部的跳转就能和 Next.js 路由同步。
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <RouterProvider navigate={router.push}>
      {children}
    </RouterProvider>
  );
}
