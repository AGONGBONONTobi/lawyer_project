import * as React from "react"
import { AnimatePresence, motion, type MotionProps, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

interface ShiftCardProps
  extends Omit<MotionProps, "onAnimationStart" | "onAnimationComplete"> {
  className?: string
  topContent?: React.ReactNode
  middleContent?: React.ReactNode
  topAnimateContent?: React.ReactNode
  bottomContent?: React.ReactNode
  collapsedHeight?: number
  expandedHeight?: number
}

const ShiftCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, ...props }, ref) => (
  <div ref={ref} {...props}>
    {children}
  </div>
))
ShiftCardHeader.displayName = "ShiftCardHeader"

interface ShiftCardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  isHovered: boolean
  collapsedHeight?: number
  expandedHeight?: number
  reducedMotion?: boolean
}
const ShiftCardContent = React.forwardRef<
  HTMLDivElement,
  ShiftCardContentProps
>(
  (
    {
      isHovered,
      collapsedHeight = 44,
      expandedHeight = 196,
      reducedMotion = false,
      children,
      ...divProps
    },
    ref
  ) => {
    const motionProps: MotionProps = {
      initial: reducedMotion ? false : { opacity: 1, height: collapsedHeight },
      animate: isHovered
        ? { opacity: 1, height: expandedHeight }
        : { opacity: 1, height: collapsedHeight },
      transition: reducedMotion
        ? { duration: 0 }
        : { duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] },
    }

    return (
      <motion.div
        key="shift-card-content"
        ref={ref}
        {...motionProps}
        className={divProps.className}
      >
        {children}
      </motion.div>
    )
  }
)
ShiftCardContent.displayName = "ShiftCardContent"

const ShiftCard = React.forwardRef<HTMLDivElement, ShiftCardProps>(
  (
    {
      className,
      topContent,
      topAnimateContent,
      middleContent,
      bottomContent,
      collapsedHeight = 44,
      expandedHeight = 196,
      ...props
    },
    ref
  ) => {
    const [isHovered, setHovered] = React.useState(false)
    const reduceMotion = useReducedMotion()

    const handleMouseEnter = () => setHovered(true)
    const handleMouseLeave = () => setHovered(false)
    const handleFocus = () => setHovered(true)
    const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        setHovered(false)
      }
    }
    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest("a, button")) return
      setHovered((prev) => !prev)
    }

    return (
      <motion.div
        ref={ref}
        className={cn(
          "min-h-[280px] w-full",
          "group relative flex flex-col items-center justify-between overflow-hidden rounded-[24px] p-5 text-sm",
          "bg-card hover:cursor-pointer",
          "shadow-[0_10px_28px_rgba(27,49,42,0.06)]",
          className
        )}
        initial={reduceMotion ? false : { y: 16, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.38, ease: [0.22, 1, 0.36, 1] }
        }
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={handleClick}
        {...props}
      >
        <ShiftCardHeader className="relative flex w-full flex-col">
          <div className="w-full">
            {topContent}

            <AnimatePresence>
              {isHovered ? <>{topAnimateContent}</> : null}
            </AnimatePresence>
          </div>
        </ShiftCardHeader>

        <div className="w-full pb-12">
          <AnimatePresence>
            {!isHovered ? <>{middleContent}</> : null}
          </AnimatePresence>
        </div>

        <ShiftCardContent
          isHovered={isHovered}
          collapsedHeight={collapsedHeight}
          expandedHeight={expandedHeight}
          reducedMotion={Boolean(reduceMotion)}
          className="absolute right-0 bottom-0 left-0 flex flex-col justify-between overflow-hidden rounded-t-[20px]"
        >
          <div className="flex h-full w-full flex-col justify-between">
            {bottomContent}
          </div>
        </ShiftCardContent>
      </motion.div>
    )
  }
)

ShiftCard.displayName = "ShiftCard"

export { ShiftCard, ShiftCardHeader, ShiftCardContent }
export default ShiftCard
