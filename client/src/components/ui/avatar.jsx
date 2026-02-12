import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar" // Need to install this or mock it.
// Since user complained about minimal components, I should probably check if I can mock it without radix or just implement basic div logic.
// I will implement a basic version that mimics radix but without the dependency to avoid install errors/complexity if not needed.
// Actually, let's use a simple implementation since I can't guarantee radix installation right now without checking package.json (I checked and it's not there).

import { cn } from "@/lib/utils"

const Avatar = React.forwardRef(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
            className
        )}
        {...props}
    />
))
Avatar.displayName = "Avatar"

const AvatarImage = React.forwardRef(({ className, src, alt, ...props }, ref) => {
    if (!src) return null;
    return (
        <img
            ref={ref}
            src={src}
            alt={alt}
            className={cn("aspect-square h-full w-full", className)}
            {...props}
        />
    )
})
AvatarImage.displayName = "AvatarImage"

const AvatarFallback = React.forwardRef(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "flex h-full w-full items-center justify-center rounded-full bg-muted",
            className
        )}
        {...props}
    >
        {children}
    </div>
))
AvatarFallback.displayName = "AvatarFallback"

export { Avatar, AvatarImage, AvatarFallback }
