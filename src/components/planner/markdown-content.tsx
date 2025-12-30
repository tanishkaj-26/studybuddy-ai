"use client";

import Markdown from "markdown-to-jsx";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  // Split the content by weeks to create accordion items
  const sections = content.split(/(?=Week \d+:)/g).filter(s => s.trim() !== "");

  // Find the introductory text before the first week
  const introContent = sections[0] && !sections[0].startsWith("Week") ? sections.shift() : null;

  return (
    <div className="prose prose-sm max-w-none dark:prose-invert font-body">
      {introContent && (
         <Markdown
          options={{
            wrapper: 'article',
            forceBlock: true,
          }}
        >
          {introContent}
        </Markdown>
      )}

      <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
        {sections.map((section, index) => {
          const titleMatch = section.match(/Week \d+: (.*)/);
          const title = titleMatch ? `Week ${index + 1}: ${titleMatch[1]}` : `Section ${index + 1}`;
          return (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger>{title}</AccordionTrigger>
              <AccordionContent>
                <Markdown
                  options={{
                    wrapper: 'article',
                    forceBlock: true,
                  }}
                >
                  {section}
                </Markdown>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
