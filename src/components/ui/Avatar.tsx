import * as React from "react"
import { cn } from "../../lib/utils"

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    src?: string
    fallback: string
    size?: "sm" | "md" | "lg"
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
    ({ className, src, fallback, size = "md", ...props }, ref) => {
        const sizes = {
            sm: "h-8 w-8 text-xs",
            md: "h-10 w-10 text-sm",
            lg: "h-14 w-14 text-base",
        }

        return (
            <div
                ref={ref}
                className={cn(
                    "relative flex shrink-0 overflow-hidden rounded-full bg-secondary",
                    sizes[size],
                    className
                )}
                {...props}
            >
                {src ? (
                    <img
                        className="aspect-square h-full w-full object-cover"
                        src={src}
                        alt={fallback}
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-primary/10 font-semibold text-primary">
                        {fallback.slice(0, 2).toUpperCase()}
                    </div>
                )}
            </div>
        )
    }
)
Avatar.displayName = "Avatar"

export { Avatar }
