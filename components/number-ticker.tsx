"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

/**
 * 升级版 NumberTicker 组件
 * 
 * @param value - 最终目标数值
 * @param startValue - 起始数值（默认 0）
 * @param direction - 动画方向
 * @param delay - 延迟开始时间（秒）
 * @param stiffness - 刚度：数值越高，跳动越快、动力越强（默认 100）
 * @param damping - 阻尼：数值越高，越稳重；数值越低，越容易产生弹簧回弹感（默认 60）
 * @param className - 自定义样式类名
 */
export default function NumberTicker({
  value,
  startValue = 0,
  direction = "up",
  delay = 0,
  stiffness = 100,
  damping = 60,
  className,
}: {
  value: number;
  startValue?: number;
  direction?: "up" | "down";
  delay?: number;
  stiffness?: number;
  damping?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  // 根据方向和起始值设定初始位置
  const initialValue = direction === "down" ? value : startValue;
  const motionValue = useMotionValue(initialValue);

  // 将外部传入的 stiffness 和 damping 应用到弹簧物理引擎
  const springValue = useSpring(motionValue, {
    damping: damping,
    stiffness: stiffness,
  });

  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        // 目标值也根据方向调整
        motionValue.set(direction === "down" ? startValue : value);
      }, delay * 1000);
    }
  }, [motionValue, isInView, delay, value, startValue, direction]);

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (ref.current) {
          ref.current.textContent = Intl.NumberFormat("en-US").format(
            Number(latest.toFixed(0)),
          );
        }
      }),
    [springValue],
  );

  return (
    <span
      className={`inline-block tabular-nums text-black dark:text-white tracking-tighter ${className}`}
      ref={ref}
    />
  );
}
