"use client";

import { useState, useEffect, useRef, ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: "fadeIn" | "slideUp" | "slideLeft" | "slideRight" | "scaleIn" | "slideUpStagger";
  delay?: number;
  duration?: number;
  threshold?: number;
}

export function AnimatedSection({
  children,
  className = "",
  animation = "fadeIn",
  delay = 0,
  duration = 1000,
  threshold = 0.1
}: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          setHasAnimated(true);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold, hasAnimated]);

  const getAnimationClasses = () => {
    const baseClasses = "transition-all duration-1000 ease-out";
    
    switch (animation) {
      case "fadeIn":
        return `${baseClasses} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`;
      
      case "slideUp":
        return `${baseClasses} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`;
      
      case "slideLeft":
        return `${baseClasses} ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`;
      
      case "slideRight":
        return `${baseClasses} ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`;
      
      case "scaleIn":
        return `${baseClasses} ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`;
      
      case "slideUpStagger":
        return `${baseClasses} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`;
      
      default:
        return baseClasses;
    }
  };

  return (
    <div
      ref={ref}
      className={`${className} ${getAnimationClasses()}`}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`
      }}
    >
      {children}
    </div>
  );
}

// Special component for staggered children animations
interface StaggeredChildrenProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  animation?: "fadeIn" | "slideUp" | "slideLeft" | "slideRight" | "scaleIn";
}

export function StaggeredChildren({
  children,
  className = "",
  staggerDelay = 150,
  animation = "fadeIn"
}: StaggeredChildrenProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const getChildAnimationClasses = (index: number) => {
    const baseClasses = "transition-all duration-700 ease-out";
    const delay = isVisible ? index * staggerDelay : 0;
    
    let animationClasses = "";
    switch (animation) {
      case "fadeIn":
        animationClasses = isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";
        break;
      case "slideUp":
        animationClasses = isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12";
        break;
      case "slideLeft":
        animationClasses = isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12";
        break;
      case "slideRight":
        animationClasses = isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12";
        break;
      case "scaleIn":
        animationClasses = isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95";
        break;
    }
    
    return `${baseClasses} ${animationClasses}`;
  };

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children) ? (
        children.map((child, index) => (
          <div
            key={index}
            className={getChildAnimationClasses(index)}
            style={{
              transitionDelay: `${index * staggerDelay}ms`
            }}
          >
            {child}
          </div>
        ))
      ) : (
        <div className={getChildAnimationClasses(0)}>{children}</div>
      )}
    </div>
  );
}
