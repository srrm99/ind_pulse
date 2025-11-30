"use client";

import dynamic from "next/dynamic";
import "@crayonai/react-ui/styles/index.css";
import { SuggestionCards } from "../components/SuggestionCards";

const C1Chat = dynamic(() => import("@thesysai/genui-sdk").then((mod) => mod.C1Chat), {
  ssr: false,
});

export default function Home() {
  return (
    <div className="relative h-screen w-full">
      <C1Chat apiUrl="/api/chat" agentName="IndPulse" logoUrl="/logo.png" />
      <SuggestionCards />
    </div>
  );
}

