import React, { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

export type Messages = {
  content: string;
  role: "user" | "bot";
};

type ChatMessagesProps = {
  messages: Messages[];
};

const ChatMessages = ({ messages }: ChatMessagesProps) => {
  const lastMessageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const onMessageCopy = (e: React.ClipboardEvent): void => {
    const selection = window.getSelection()?.toString().trim();
    if (selection) {
      e.preventDefault();
      e.clipboardData.setData("text/plain", selection);
    }
  };

  return (
    <>
      {messages.map((message, index) => (
        <div
          key={index}
          ref={lastMessageRef}
          onCopy={onMessageCopy}
          className={`px-3 py-1 max-w-lg rounded-xl ${
            message.role === "user"
              ? "bg-blue-600 text-white self-end"
              : "bg-gray-200 text-gray-800 self-start"
          }`}
        >
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
      ))}
    </>
  );
};

export default ChatMessages;
