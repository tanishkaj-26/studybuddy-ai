import { ChatInterface } from "@/components/tutor/chat-interface";

export const metadata = {
    title: "AI Tutor - StudyBuddy AI",
};

export default function TutorPage() {
  return (
    <div className="h-full flex flex-col">
       <ChatInterface />
    </div>
  );
}
