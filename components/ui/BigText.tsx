import clsx from 'clsx'

interface BigTextProps {
  children: string
  className?: string
  style?: React.CSSProperties
}

export default function BigText({ children, className, style }: BigTextProps) {
  return (
    <span
      className={clsx('big-outline', className)}
      style={style}
      aria-hidden="true"
    >
      {children}
    </span>
  )
}
