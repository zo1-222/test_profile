"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Card3D 组件：实现一个能随鼠标平滑旋转、带有深度感的 3D 交互卡片。
 * 
 * 核心原理：
 * 1. 捕捉鼠标在卡片上的相对位置（X, Y）。
 * 2. 将位置转换为 -0.5 到 0.5 之间的比例值。
 * 3. 通过“弹簧物理公式”让这些数值的变化变得平滑、有重量感。
 * 4. 将平滑后的数值映射为具体的旋转角度（rotateX, rotateY）。
 */
export default function Card3D({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  // 引用 DOM 元素，用于在 handleMouseMove 中计算鼠标距离卡片边界的距离
  const cardRef = useRef<HTMLDivElement>(null);

  // --- 1. 定义底层数据流 ---
  // x 和 y 存储鼠标在卡片上的原始比例坐标（-0.5 到 0.5）
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // --- 2. 处理平滑度（物理引擎） ---
  // 使用 useSpring 将原始数值转化为带物理属性的数值
  // stiffness (刚度): 150 表示动力较强，回弹有力
  // damping (阻尼): 20 表示阻力适中，既不生硬也不晃动太久
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // --- 3. 数值映射（将位置转为角度） ---
  // rotateX: 鼠标上下移动 (mouseY) 控制卡片绕 X 轴旋转（抬头/低头）
  // 当比例为 -0.5 (顶部) 时，向上仰 12 度；当比例为 0.5 (底部) 时，向下俯 12 度
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [12, -12]);
  
  // rotateY: 鼠标左右移动 (mouseX) 控制卡片绕 Y 轴旋转（侧身）
  // 当比例为 -0.5 (左边) 时，向左转 12 度；当比例为 0.5 (右边) 时，向右转 12 度
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-12, 12]);

  // --- 4. 交互逻辑函数 ---
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    // 获取卡片在当前视口中的矩形信息（top, left, width, height）
    const rect = cardRef.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    // 计算鼠标距离卡片左上角的像素坐标
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    // 将像素转化为比例（0 到 1），然后再平移到 -0.5 到 0.5 区间
    // 这样 0 就代表卡片的中心点
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  // 鼠标离开时，将 x 和 y 重置为 0，卡片就会平滑弹回平面
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{
        perspective: "1000px", // 透视距离：决定了 3D 效果的强烈程度。数值越小，变形越夸张。
      }}
      className={`relative ${className}`}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateY, // 绑定 Y 轴旋转
          rotateX, // 绑定 X 轴旋转
          transformStyle: "preserve-3d", // 关键：开启此项后，子元素才能在 3D 空间中堆叠（实现悬浮感）
        }}
        className="relative w-full h-full rounded-xl bg-gradient-to-br from-neutral-100 to-white dark:from-neutral-900 dark:to-neutral-800 shadow-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden cursor-pointer"
      >
        {/* 
            内层容器：通过 translateZ 将内容在 Z 轴（纵深）方向上推出来
            这会产生一种“文字浮在卡片上方”的视觉效果
        */}
        <div
          style={{
            transform: "translateZ(75px)", // 75px 表示内容距离底座的高度
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-4 grid place-content-center rounded-xl bg-white dark:bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
