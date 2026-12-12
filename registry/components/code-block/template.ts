import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderCodeBlockTemplate(recipe: SlotRecipe): string {
  const { root, header, language, pre, code, lineNumber } = recipe.slots

  return `"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "./button"

export interface CodeBlockProps extends React.ComponentProps<"div"> {
  code: string
  language?: string
  filename?: string
  showLineNumbers?: boolean
}

function CodeBlock({
  code: codeText,
  language: lang = "text",
  filename,
  showLineNumbers = false,
  className,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(codeText)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }, [codeText])

  const lines = React.useMemo(() => codeText.split("\\n"), [codeText])

  return (
    <div
      data-slot="code-block"
      className={cn(${quoteString(root)}, className)}
      {...props}
    >
      <div data-slot="code-block-header" className={${quoteString(header)}}>
        <span
          data-slot="code-block-language"
          className={${quoteString(language)}}
        >
          {filename ?? lang}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={handleCopy}
          aria-label={copied ? "Copied" : "Copy code"}
        >
          {copied ? (
            <CheckIcon className="size-3.5" />
          ) : (
            <CopyIcon className="size-3.5" />
          )}
        </Button>
      </div>
      <pre data-slot="code-block-pre" className={${quoteString(pre)}}>
        <code data-slot="code-block-code" className={${quoteString(code)}}>
          {showLineNumbers
            ? lines.map((line, i) => (
                <span key={i} className="block">
                  <span className={${quoteString(lineNumber)}}>{i + 1}</span>
                  {line}
                </span>
              ))
            : codeText}
        </code>
      </pre>
    </div>
  )
}

export { CodeBlock }
`
}
