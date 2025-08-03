import React from "react";
import { cn } from "@/lib/utils";

interface ResponsiveGridProps {
  children: React.ReactNode;
  className?: string;
  cols?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
  gap?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
  rows?: "auto" | "min-content" | "max-content" | "fr" | number;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
}

interface ResponsiveGridItemProps {
  children: React.ReactNode;
  className?: string;
  colSpan?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
  rowSpan?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
  order?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
}

// Grid Container Component
export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  className,
  cols = { default: 1, sm: 2, md: 3, lg: 4, xl: 5, "2xl": 6 },
  gap = { default: 4, sm: 4, md: 6, lg: 6, xl: 8, "2xl": 8 },
  rows = "auto",
  align = "stretch",
  justify = "start",
}) => {
  // Generate grid columns classes
  const getGridColsClass = () => {
    const classes = [];
    
    if (cols.default) classes.push(`grid-cols-${cols.default}`);
    if (cols.sm) classes.push(`sm:grid-cols-${cols.sm}`);
    if (cols.md) classes.push(`md:grid-cols-${cols.md}`);
    if (cols.lg) classes.push(`lg:grid-cols-${cols.lg}`);
    if (cols.xl) classes.push(`xl:grid-cols-${cols.xl}`);
    if (cols["2xl"]) classes.push(`2xl:grid-cols-${cols["2xl"]}`);
    
    return classes.join(" ");
  };

  // Generate gap classes
  const getGapClass = () => {
    const classes = [];
    
    if (gap.default) classes.push(`gap-${gap.default}`);
    if (gap.sm) classes.push(`sm:gap-${gap.sm}`);
    if (gap.md) classes.push(`md:gap-${gap.md}`);
    if (gap.lg) classes.push(`lg:gap-${gap.lg}`);
    if (gap.xl) classes.push(`xl:gap-${gap.xl}`);
    if (gap["2xl"]) classes.push(`2xl:gap-${gap["2xl"]}`);
    
    return classes.join(" ");
  };

  // Generate alignment classes
  const getAlignmentClasses = () => {
    const alignmentMap = {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    };

    const justifyMap = {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
      evenly: "justify-evenly",
    };

    return `${alignmentMap[align]} ${justifyMap[justify]}`;
  };

  return (
    <div
      className={cn(
        "grid",
        getGridColsClass(),
        getGapClass(),
        getAlignmentClasses(),
        className
      )}
    >
      {children}
    </div>
  );
};

// Grid Item Component
export const ResponsiveGridItem: React.FC<ResponsiveGridItemProps> = ({
  children,
  className,
  colSpan,
  rowSpan,
  order,
}) => {
  // Generate column span classes
  const getColSpanClass = () => {
    if (!colSpan) return "";
    
    const classes = [];
    
    if (colSpan.default) classes.push(`col-span-${colSpan.default}`);
    if (colSpan.sm) classes.push(`sm:col-span-${colSpan.sm}`);
    if (colSpan.md) classes.push(`md:col-span-${colSpan.md}`);
    if (colSpan.lg) classes.push(`lg:col-span-${colSpan.lg}`);
    if (colSpan.xl) classes.push(`xl:col-span-${colSpan.xl}`);
    if (colSpan["2xl"]) classes.push(`2xl:col-span-${colSpan["2xl"]}`);
    
    return classes.join(" ");
  };

  // Generate row span classes
  const getRowSpanClass = () => {
    if (!rowSpan) return "";
    
    const classes = [];
    
    if (rowSpan.default) classes.push(`row-span-${rowSpan.default}`);
    if (rowSpan.sm) classes.push(`sm:row-span-${rowSpan.sm}`);
    if (rowSpan.md) classes.push(`md:row-span-${rowSpan.md}`);
    if (rowSpan.lg) classes.push(`lg:row-span-${rowSpan.lg}`);
    if (rowSpan.xl) classes.push(`xl:row-span-${rowSpan.xl}`);
    if (rowSpan["2xl"]) classes.push(`2xl:row-span-${rowSpan["2xl"]}`);
    
    return classes.join(" ");
  };

  // Generate order classes
  const getOrderClass = () => {
    if (!order) return "";
    
    const classes = [];
    
    if (order.default) classes.push(`order-${order.default}`);
    if (order.sm) classes.push(`sm:order-${order.sm}`);
    if (order.md) classes.push(`md:order-${order.md}`);
    if (order.lg) classes.push(`lg:order-${order.lg}`);
    if (order.xl) classes.push(`xl:order-${order.xl}`);
    if (order["2xl"]) classes.push(`2xl:order-${order["2xl"]}`);
    
    return classes.join(" ");
  };

  return (
    <div
      className={cn(
        getColSpanClass(),
        getRowSpanClass(),
        getOrderClass(),
        className
      )}
    >
      {children}
    </div>
  );
};

// Responsive Container Component
interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  padding?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  className,
  size = "xl",
  padding = { default: 4, sm: 6, md: 8, lg: 8, xl: 12, "2xl": 16 },
}) => {
  const sizeMap = {
    sm: "max-w-screen-sm",
    md: "max-w-screen-md", 
    lg: "max-w-screen-lg",
    xl: "max-w-screen-xl",
    "2xl": "max-w-screen-2xl",
    full: "max-w-full",
  };

  // Generate padding classes
  const getPaddingClass = () => {
    const classes = [];
    
    if (padding.default) classes.push(`px-${padding.default}`);
    if (padding.sm) classes.push(`sm:px-${padding.sm}`);
    if (padding.md) classes.push(`md:px-${padding.md}`);
    if (padding.lg) classes.push(`lg:px-${padding.lg}`);
    if (padding.xl) classes.push(`xl:px-${padding.xl}`);
    if (padding["2xl"]) classes.push(`2xl:px-${padding["2xl"]}`);
    
    return classes.join(" ");
  };

  return (
    <div
      className={cn(
        "w-full mx-auto",
        sizeMap[size],
        getPaddingClass(),
        className
      )}
    >
      {children}
    </div>
  );
};

// Responsive Flex Component
interface ResponsiveFlexProps {
  children: React.ReactNode;
  className?: string;
  direction?: {
    default?: "row" | "col";
    sm?: "row" | "col";
    md?: "row" | "col";
    lg?: "row" | "col";
    xl?: "row" | "col";
    "2xl"?: "row" | "col";
  };
  wrap?: {
    default?: boolean;
    sm?: boolean;
    md?: boolean;
    lg?: boolean;
    xl?: boolean;
    "2xl"?: boolean;
  };
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  gap?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
}

export const ResponsiveFlex: React.FC<ResponsiveFlexProps> = ({
  children,
  className,
  direction = { default: "row" },
  wrap,
  align = "center",
  justify = "start",
  gap = { default: 4 },
}) => {
  // Generate direction classes
  const getDirectionClass = () => {
    const classes = [];
    
    if (direction.default) classes.push(`flex-${direction.default}`);
    if (direction.sm) classes.push(`sm:flex-${direction.sm}`);
    if (direction.md) classes.push(`md:flex-${direction.md}`);
    if (direction.lg) classes.push(`lg:flex-${direction.lg}`);
    if (direction.xl) classes.push(`xl:flex-${direction.xl}`);
    if (direction["2xl"]) classes.push(`2xl:flex-${direction["2xl"]}`);
    
    return classes.join(" ");
  };

  // Generate wrap classes
  const getWrapClass = () => {
    if (!wrap) return "";
    
    const classes = [];
    
    if (wrap.default) classes.push("flex-wrap");
    if (wrap.sm) classes.push("sm:flex-wrap");
    if (wrap.md) classes.push("md:flex-wrap");
    if (wrap.lg) classes.push("lg:flex-wrap");
    if (wrap.xl) classes.push("xl:flex-wrap");
    if (wrap["2xl"]) classes.push("2xl:flex-wrap");
    
    return classes.join(" ");
  };

  // Generate gap classes
  const getGapClass = () => {
    const classes = [];
    
    if (gap.default) classes.push(`gap-${gap.default}`);
    if (gap.sm) classes.push(`sm:gap-${gap.sm}`);
    if (gap.md) classes.push(`md:gap-${gap.md}`);
    if (gap.lg) classes.push(`lg:gap-${gap.lg}`);
    if (gap.xl) classes.push(`xl:gap-${gap.xl}`);
    if (gap["2xl"]) classes.push(`2xl:gap-${gap["2xl"]}`);
    
    return classes.join(" ");
  };

  // Generate alignment classes
  const getAlignmentClasses = () => {
    const alignmentMap = {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
      baseline: "items-baseline",
    };

    const justifyMap = {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
      evenly: "justify-evenly",
    };

    return `${alignmentMap[align]} ${justifyMap[justify]}`;
  };

  return (
    <div
      className={cn(
        "flex",
        getDirectionClass(),
        getWrapClass(),
        getGapClass(),
        getAlignmentClasses(),
        className
      )}
    >
      {children}
    </div>
  );
};

// Mobile-First Stack Component
interface ResponsiveStackProps {
  children: React.ReactNode;
  className?: string;
  spacing?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
  align?: "start" | "center" | "end" | "stretch";
  horizontal?: {
    sm?: boolean;
    md?: boolean;
    lg?: boolean;
    xl?: boolean;
    "2xl"?: boolean;
  };
}

export const ResponsiveStack: React.FC<ResponsiveStackProps> = ({
  children,
  className,
  spacing = { default: 4, sm: 4, md: 6, lg: 6, xl: 8, "2xl": 8 },
  align = "start",
  horizontal,
}) => {
  // Generate spacing classes
  const getSpacingClass = () => {
    const classes = [];
    
    if (spacing.default) classes.push(`space-y-${spacing.default}`);
    if (spacing.sm) classes.push(`sm:space-y-${spacing.sm}`);
    if (spacing.md) classes.push(`md:space-y-${spacing.md}`);
    if (spacing.lg) classes.push(`lg:space-y-${spacing.lg}`);
    if (spacing.xl) classes.push(`xl:space-y-${spacing.xl}`);
    if (spacing["2xl"]) classes.push(`2xl:space-y-${spacing["2xl"]}`);
    
    return classes.join(" ");
  };

  // Generate horizontal spacing classes for breakpoints where stack becomes horizontal
  const getHorizontalSpacingClass = () => {
    if (!horizontal) return "";
    
    const classes = [];
    
    if (horizontal.sm) {
      classes.push(`sm:space-y-0 sm:space-x-${spacing.sm || spacing.default || 4} sm:flex sm:flex-row`);
    }
    if (horizontal.md) {
      classes.push(`md:space-y-0 md:space-x-${spacing.md || spacing.default || 4} md:flex md:flex-row`);
    }
    if (horizontal.lg) {
      classes.push(`lg:space-y-0 lg:space-x-${spacing.lg || spacing.default || 4} lg:flex lg:flex-row`);
    }
    if (horizontal.xl) {
      classes.push(`xl:space-y-0 xl:space-x-${spacing.xl || spacing.default || 4} xl:flex xl:flex-row`);
    }
    if (horizontal["2xl"]) {
      classes.push(`2xl:space-y-0 2xl:space-x-${spacing["2xl"] || spacing.default || 4} 2xl:flex 2xl:flex-row`);
    }
    
    return classes.join(" ");
  };

  // Generate alignment classes
  const getAlignmentClass = () => {
    const alignmentMap = {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    };

    return alignmentMap[align];
  };

  return (
    <div
      className={cn(
        "flex flex-col",
        getSpacingClass(),
        getHorizontalSpacingClass(),
        getAlignmentClass(),
        className
      )}
    >
      {children}
    </div>
  );
};
