import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderQuestionnaireTemplate(recipe: SlotRecipe): string {
  const { root, header, title, description, options, option, footer } =
    recipe.slots

  return `"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Questionnaire({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire"
      className={cn(${quoteString(root)}, className)}
      {...props}
    />
  )
}

function QuestionnaireHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-header"
      className={cn(${quoteString(header)}, className)}
      {...props}
    />
  )
}

function QuestionnaireTitle({
  className,
  ...props
}: React.ComponentProps<"h4">) {
  return (
    <h4
      data-slot="questionnaire-title"
      className={cn(${quoteString(title)}, className)}
      {...props}
    />
  )
}

function QuestionnaireDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="questionnaire-description"
      className={cn(${quoteString(description)}, className)}
      {...props}
    />
  )
}

function QuestionnaireOptions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="radiogroup"
      data-slot="questionnaire-options"
      className={cn(${quoteString(options)}, className)}
      {...props}
    />
  )
}

function QuestionnaireOption({
  className,
  selected = false,
  children,
  ...props
}: React.ComponentProps<"button"> & { selected?: boolean }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      data-slot="questionnaire-option"
      data-selected={selected}
      className={cn(${quoteString(option)}, className)}
      {...props}
    >
      <span className="flex-1 text-left">{children}</span>
      {selected && <CheckIcon className="size-3.5 shrink-0" />}
    </button>
  )
}

function QuestionnaireFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-footer"
      className={cn(${quoteString(footer)}, className)}
      {...props}
    />
  )
}

export {
  Questionnaire,
  QuestionnaireHeader,
  QuestionnaireTitle,
  QuestionnaireDescription,
  QuestionnaireOptions,
  QuestionnaireOption,
  QuestionnaireFooter,
}
`
}
