"use client";

import type { User } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  role: "user" | "assistant" | "loading";
  content: string;
}

interface ChatMessageProps {
  message: Message;
  user: User | null;
}

export function ChatMessage({ message, user }: ChatMessageProps) {
  const isAssistant = message.role === "assistant" || message.role === "loading";

  const getInitials = (name: string | null) => {
    if (!name) return "U";
    const names = name.split(" ");
    if (names.length > 1) {
      return names[0][0] + names[names.length - 1][0];
    }
    return name[0];
  };

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        !isAssistant && "justify-end"
      )}
    >
      {isAssistant && (
        <Avatar className="h-8 w-8">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-primary/20">
            <Icons.logo className="h-5 w-5 text-primary" />
          </div>
        </Avatar>
      )}

      <div
        className={cn(
          "max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2",
          isAssistant
            ? "bg-secondary"
            : "bg-primary text-primary-foreground"
        )}
      >
        {message.role === "loading" ? (
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-current animate-pulse delay-0"></span>
            <span className="h-2 w-2 rounded-full bg-current animate-pulse delay-150"></span>
            <span className="h-2 w-2 rounded-full bg-current animate-pulse delay-300"></span>
          </div>
        ) : (
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        )}
      </div>

      {!isAssistant && user && (
        <Avatar className="h-8 w-8">
          <AvatarImage
            src={user.photoURL || ""}
            alt={user.displayName || "User"}
          />
          <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
