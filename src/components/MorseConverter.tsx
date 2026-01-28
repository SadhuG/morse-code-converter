import { Check, Copy } from "lucide-react";
import { useMorseConverter } from "../hooks/useMorseConverter";

export function MorseConverter() {
  const {
    mode,
    input,
    output,
    setInput,
    toggleMode,
    copyToClipboard,
    isCopied,
  } = useMorseConverter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-b from-white to-gray-50 px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-light tracking-tight text-gray-900">
            Morse Code
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Convert between text and Morse code
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="mb-8 flex gap-3">
          <button
            onClick={toggleMode}
            className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
              mode === "encode"
                ? "bg-gray-900 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Encode
          </button>
          <button
            onClick={toggleMode}
            className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
              mode === "decode"
                ? "bg-gray-900 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Decode
          </button>
        </div>

        {/* Input Section */}
        <div className="mb-6">
          <label className="mb-3 block text-sm font-medium text-gray-700">
            {mode === "encode" ? "Text" : "Morse Code"}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              mode === "encode"
                ? "Enter text to convert to Morse code..."
                : "Enter Morse code to convert to text...\n(Use spaces between letters, 3+ spaces between words)"
            }
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 font-mono text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:outline-none"
            rows={4}
          />
        </div>

        {/* Output Section */}
        <div className="mb-6">
          <label className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              {mode === "encode" ? "Morse Code" : "Text"}
            </span>
            {output && (
              <span className="text-xs text-gray-500">
                {output.length} character{output.length !== 1 ? "s" : ""}
              </span>
            )}
          </label>
          <div className="relative">
            {output ? (
              <div className="animate-in fade-in-50 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-sm wrap-break-word whitespace-pre-wrap text-gray-900 duration-300 select-all">
                {output}
              </div>
            ) : (
              <div className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-400">
                {mode === "encode"
                  ? "Morse code output will appear here"
                  : "Decoded text will appear here"}
              </div>
            )}
            {output && (
              <button
                onClick={() => copyToClipboard()}
                className="absolute top-3 right-3 rounded-md bg-white p-2 text-gray-400 transition-all duration-200 hover:bg-gray-100 hover:text-gray-600 focus:ring-1 focus:ring-gray-900 focus:outline-none"
                title="Copy to clipboard"
              >
                {isCopied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            )}
          </div>
          {isCopied && (
            <p className="animate-in fade-in-50 mt-2 text-xs text-green-600">
              Copied to clipboard
            </p>
          )}
        </div>

        {/* Info Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p>
            {mode === "encode"
              ? "Supports letters, numbers, and common punctuation"
              : "Unrecognized code will be shown as ?"}
          </p>
        </div>
      </div>
    </div>
  );
}
