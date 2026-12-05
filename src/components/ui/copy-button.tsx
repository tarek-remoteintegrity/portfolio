"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { SwapIcon } from "@/components/ui/swap-icon";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

export function CopyButton({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleCopy() {
    const ok = await copyToClipboard(value);
    if (!ok) {
      toast.error(`Couldn't copy ${label.toLowerCase()}`, { description: value });
      return;
    }
    toast.success(`${label} copied`, { description: value });
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label.toLowerCase()}`}
      className={cn(
        "relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-subtle-foreground transition-colors hover:bg-surface-3 hover:text-foreground",
        copied && "text-brand hover:text-brand",
        className,
      )}
    >
      <SwapIcon
        active={copied}
        idle={<Copy className="size-4" />}
        done={<Check className="size-4" />}
      />
    </button>
  );
}
