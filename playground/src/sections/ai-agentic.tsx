
import { MatrixRows } from "./matrix-table"
import { pick, type ComponentRow } from "./types"

import * as DefaultCodeBlock from "../generated/default/code-block"
import * as FrostedCodeBlock from "../generated/frosted/code-block"
import * as CrystalCodeBlock from "../generated/crystal/code-block"
import * as BrutalCodeBlock from "../generated/brutal/code-block"
import * as VanguardCodeBlock from "../generated/vanguard/code-block"

import * as DefaultMessage from "../generated/default/message"
import * as FrostedMessage from "../generated/frosted/message"
import * as CrystalMessage from "../generated/crystal/message"
import * as BrutalMessage from "../generated/brutal/message"
import * as VanguardMessage from "../generated/vanguard/message"

import * as DefaultMessageScroller from "../generated/default/message-scroller"
import * as FrostedMessageScroller from "../generated/frosted/message-scroller"
import * as CrystalMessageScroller from "../generated/crystal/message-scroller"
import * as BrutalMessageScroller from "../generated/brutal/message-scroller"
import * as VanguardMessageScroller from "../generated/vanguard/message-scroller"

import * as DefaultBubble from "../generated/default/bubble"
import * as FrostedBubble from "../generated/frosted/bubble"
import * as CrystalBubble from "../generated/crystal/bubble"
import * as BrutalBubble from "../generated/brutal/bubble"
import * as VanguardBubble from "../generated/vanguard/bubble"

import * as DefaultAttachment from "../generated/default/attachment"
import * as FrostedAttachment from "../generated/frosted/attachment"
import * as CrystalAttachment from "../generated/crystal/attachment"
import * as BrutalAttachment from "../generated/brutal/attachment"
import * as VanguardAttachment from "../generated/vanguard/attachment"

import * as DefaultTrace from "../generated/default/trace"
import * as FrostedTrace from "../generated/frosted/trace"
import * as CrystalTrace from "../generated/crystal/trace"
import * as BrutalTrace from "../generated/brutal/trace"
import * as VanguardTrace from "../generated/vanguard/trace"

import * as DefaultMarker from "../generated/default/marker"
import * as FrostedMarker from "../generated/frosted/marker"
import * as CrystalMarker from "../generated/crystal/marker"
import * as BrutalMarker from "../generated/brutal/marker"
import * as VanguardMarker from "../generated/vanguard/marker"

import * as DefaultQuestionnaire from "../generated/default/questionnaire"
import * as FrostedQuestionnaire from "../generated/frosted/questionnaire"
import * as CrystalQuestionnaire from "../generated/crystal/questionnaire"
import * as BrutalQuestionnaire from "../generated/brutal/questionnaire"
import * as VanguardQuestionnaire from "../generated/vanguard/questionnaire"

const CODE_BLOCKS = {
  default: DefaultCodeBlock,
  frosted: FrostedCodeBlock,
  crystal: CrystalCodeBlock,
  brutal: BrutalCodeBlock,
  vanguard: VanguardCodeBlock,
}
const MESSAGES = {
  default: DefaultMessage,
  frosted: FrostedMessage,
  crystal: CrystalMessage,
  brutal: BrutalMessage,
  vanguard: VanguardMessage,
}
const MESSAGE_SCROLLERS = {
  default: DefaultMessageScroller,
  frosted: FrostedMessageScroller,
  crystal: CrystalMessageScroller,
  brutal: BrutalMessageScroller,
  vanguard: VanguardMessageScroller,
}
const BUBBLES = {
  default: DefaultBubble,
  frosted: FrostedBubble,
  crystal: CrystalBubble,
  brutal: BrutalBubble,
  vanguard: VanguardBubble,
}
const ATTACHMENTS = {
  default: DefaultAttachment,
  frosted: FrostedAttachment,
  crystal: CrystalAttachment,
  brutal: BrutalAttachment,
  vanguard: VanguardAttachment,
}
const TRACES = {
  default: DefaultTrace,
  frosted: FrostedTrace,
  crystal: CrystalTrace,
  brutal: BrutalTrace,
  vanguard: VanguardTrace,
}
const MARKERS = {
  default: DefaultMarker,
  frosted: FrostedMarker,
  crystal: CrystalMarker,
  brutal: BrutalMarker,
  vanguard: VanguardMarker,
}
const QUESTIONNAIRES = {
  default: DefaultQuestionnaire,
  frosted: FrostedQuestionnaire,
  crystal: CrystalQuestionnaire,
  brutal: BrutalQuestionnaire,
  vanguard: VanguardQuestionnaire,
}

export const ROWS: ComponentRow[] = [
  {
    id: "code-block",
    title: "Code Block",
    primitive: "AI Code Viewer",
    renderCell: (style) => {
      const CB = pick(CODE_BLOCKS, style)
      return (
        <CB.CodeBlock
          language="bash"
          filename="install.sh"
          code={`pnpm dlx polycn add button\n# style: ${style}`}
          showLineNumbers
        />
      )
    },
  },
  {
    id: "message",
    title: "Message",
    primitive: "AI Chat Message",
    renderCell: (style) => {
      const M = pick(MESSAGES, style)
      const B = pick(BUBBLES, style)
      return (
        <M.Message role="assistant">
          <M.MessageAvatar>AI</M.MessageAvatar>
          <M.MessageContent>
            <B.Bubble role="assistant">
              Compiled 330 registry items cleanly.
            </B.Bubble>
            <M.MessageTimestamp>Just now</M.MessageTimestamp>
          </M.MessageContent>
        </M.Message>
      )
    },
  },
  {
    id: "message-scroller",
    title: "Message Scroller",
    primitive: "AI Chat Viewport",
    renderCell: (style) => {
      const MS = pick(MESSAGE_SCROLLERS, style)
      const B = pick(BUBBLES, style)
      return (
        <MS.MessageScroller className="h-32">
          <B.Bubble role="user" className="self-end">
            Build Section 8
          </B.Bubble>
          <B.Bubble role="assistant">
            Creating 8 AI & agentic components across all 5 styles.
          </B.Bubble>
          <B.Bubble role="system" className="self-center">
            Build succeeded (0 errors)
          </B.Bubble>
        </MS.MessageScroller>
      )
    },
  },
  {
    id: "bubble",
    title: "Bubble",
    primitive: "AI Chat Bubble",
    renderCell: (style) => {
      const B = pick(BUBBLES, style)
      return (
        <div className="flex flex-col gap-2">
          <B.Bubble role="user" className="self-end">
            Switch to {style}
          </B.Bubble>
          <B.Bubble role="assistant">Applied {style} design tokens.</B.Bubble>
        </div>
      )
    },
  },
  {
    id: "attachment",
    title: "Attachment",
    primitive: "AI File Pill",
    renderCell: (style) => {
      const A = pick(ATTACHMENTS, style)
      return (
        <A.AttachmentList>
          <A.Attachment>
            <A.AttachmentPreview />
            <A.AttachmentInfo>
              <A.AttachmentName>registry.json</A.AttachmentName>
              <A.AttachmentMeta>14.2 KB</A.AttachmentMeta>
            </A.AttachmentInfo>
            <A.AttachmentRemove />
          </A.Attachment>
        </A.AttachmentList>
      )
    },
  },
  {
    id: "trace",
    title: "Trace",
    primitive: "Agent Execution Trace",
    renderCell: (style) => {
      const Tr = pick(TRACES, style)
      return (
        <Tr.Trace>
          <Tr.TraceItem title="compile_registry" duration="120ms" status="success">
            Emitted 330 static JSON files to dist/r/
          </Tr.TraceItem>
          <Tr.TraceItem title="verify_build" duration="48ms" status="running" />
        </Tr.Trace>
      )
    },
  },
  {
    id: "marker",
    title: "Marker",
    primitive: "Inline Citation",
    renderCell: (style) => {
      const Mk = pick(MARKERS, style)
      return (
        <p className="text-xs leading-relaxed text-foreground">
          PolyCN compiles 66 components across 5 styles{" "}
          <Mk.MarkerGroup>
            <Mk.Marker>1</Mk.Marker>
            <Mk.Marker>2</Mk.Marker>
          </Mk.MarkerGroup>
          .
        </p>
      )
    },
  },
  {
    id: "questionnaire",
    title: "Questionnaire",
    primitive: "Agent Prompt Card",
    renderCell: (style) => {
      const Q = pick(QUESTIONNAIRES, style)
      return (
        <Q.Questionnaire>
          <Q.QuestionnaireHeader>
            <Q.QuestionnaireTitle>Default style?</Q.QuestionnaireTitle>
            <Q.QuestionnaireDescription>
              Choose your starting aesthetic.
            </Q.QuestionnaireDescription>
          </Q.QuestionnaireHeader>
          <Q.QuestionnaireOptions>
            <Q.QuestionnaireOption selected>Crystal Glass</Q.QuestionnaireOption>
            <Q.QuestionnaireOption>Brutal</Q.QuestionnaireOption>
          </Q.QuestionnaireOptions>
        </Q.Questionnaire>
      )
    },
  },
]

export default function SectionView({ filterId }: { filterId?: string | null }) {
  return <MatrixRows rows={ROWS} filterId={filterId} />
}
