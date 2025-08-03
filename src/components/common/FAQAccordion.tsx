import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "lucide-react";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
  allowMultiple?: boolean;
  className?: string;
};

const FAQAccordion: React.FC<FAQAccordionProps> = ({
  items,
  allowMultiple = false,
  className = "",
}) => {
  return (
    <Accordion.Root
      className={`w-full ${className}`}
      type={allowMultiple ? "multiple" : "single"}
      collapsible
    >
      {items.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="border-b border-border last:border-b-0"
        >
          <Accordion.Header className="flex">
            <Accordion.Trigger className="group flex h-14 flex-1 items-center justify-between py-4 px-6 text-left font-medium transition-all hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 [&[data-state=open]>svg]:rotate-180">
              <span className="text-base font-semibold text-card-foreground">
                {item.question}
              </span>
              <ChevronDownIcon className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="px-6 pb-4 pt-0">
              <p className="text-muted-foreground leading-relaxed">
                {item.answer}
              </p>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
};

export default FAQAccordion;
