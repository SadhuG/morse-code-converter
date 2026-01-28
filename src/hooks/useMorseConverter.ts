import { useState } from "react";
import { decodeMorse, encodeMorse } from "../utils/parser";

export type ConversionMode = "encode" | "decode";

interface UseMorseConverterReturn {
  mode: ConversionMode;
  input: string;
  output: string;
  setInput: (value: string) => void;
  toggleMode: () => void;
  copyToClipboard: () => Promise<boolean>;
  isCopied: boolean;
}

/**
 * Custom hook for Morse code conversion with clipboard support
 */
export function useMorseConverter(): UseMorseConverterReturn {
  const [mode, setMode] = useState<ConversionMode>("encode");
  const [input, setInput] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  // Generate output based on mode
  const output =
    input.trim() === ""
      ? ""
      : mode === "encode"
        ? encodeMorse(input)
        : decodeMorse(input);

  const toggleMode = () => {
    setMode((prev) => (prev === "encode" ? "decode" : "encode"));
    setInput("");
    setIsCopied(false);
  };

  const copyToClipboard = async (): Promise<boolean> => {
    if (!output) return false;

    try {
      await navigator.clipboard.writeText(output);
      setIsCopied(true);

      // Reset "copied" state after 2 seconds
      setTimeout(() => setIsCopied(false), 2000);

      return true;
    } catch (err) {
      console.error("Failed to copy to clipboard:", err);
      return false;
    }
  };

  return {
    mode,
    input,
    output,
    setInput,
    toggleMode,
    copyToClipboard,
    isCopied,
  };
}
