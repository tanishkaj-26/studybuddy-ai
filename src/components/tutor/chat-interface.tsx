"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { getTutoringAssistance } from "@/ai/flows/get-tutoring-assistance";
import { useAuth } from "@/hooks/use-auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SendHorizonal, Bot } from "lucide-react";
import { ChatMessage } from "./chat-message";
import { Form, FormControl, FormField, FormItem } from "../ui/form";
import { AnimatePresence, motion } from "framer-motion";

interface Message {
  id: number;
  role: "user" | "assistant" | "loading";
  content: string;
}

const formSchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
});

export function ChatInterface() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const { isSubmitting } = form.formState;

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector("div");
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: values.message,
    };
    const loadingMessage: Message = {
      id: Date.now() + 1,
      role: "loading",
      content: "",
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    form.reset();

    try {
      const response = await getTutoringAssistance({ question: values.message });
      const assistantMessage: Message = {
        id: Date.now() + 2,
        role: "assistant",
        content: response.answer,
      };
      setMessages((prev) => [...prev.slice(0, -1), assistantMessage]);
    } catch (error) {
      console.error("Error with AI Tutor:", error);
      const errorMessage: Message = {
        id: Date.now() + 2,
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev.slice(0, -1), errorMessage]);
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto bg-card rounded-lg shadow-lg">
      <div className="flex items-center p-4 border-b">
        <Bot className="h-6 w-6 mr-2 text-primary" />
        <h2 className="text-xl font-semibold">AI Tutor</h2>
      </div>

      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          <AnimatePresence>
            {messages.length === 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-muted-foreground p-8"
                >
                    <p>Ask me anything about your studies!</p>
                </motion.div>
            )}
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                layout
              >
                <ChatMessage message={message} user={user} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-center gap-2"
          >
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input
                      placeholder="Type your question here..."
                      autoComplete="off"
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" disabled={isSubmitting}>
              <SendHorizonal className="h-4 w-4" />
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
