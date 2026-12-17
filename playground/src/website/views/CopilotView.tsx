import { useState } from "react"
import { Paperclip, Send } from "lucide-react"

import type { StyleKit } from "../kits"

export function CopilotView({
  kit,
  styleName,
}: {
  kit: StyleKit
  styleName: string
}) {
  const [choice, setChoice] = useState("crystal")
  const [prompt, setPrompt] = useState("")
  const {
    Attachment,
    Bubble,
    Button,
    ButtonGroup,
    Card,
    CodeBlock,
    InputGroup,
    Marker,
    Message,
    MessageScroller,
    Questionnaire,
    Trace,
  } = kit

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Main Chat Stream */}
      <Card.Card className="lg:col-span-2 flex flex-col">
        <Card.CardHeader>
          <Card.CardTitle>PolyCN AI Copilot</Card.CardTitle>
          <Card.CardDescription>
            End-to-end AI & Agentic Web components styled in {styleName}
          </Card.CardDescription>
        </Card.CardHeader>
        <Card.CardContent className="space-y-4">
          <MessageScroller.MessageScroller className="h-80">
            <Message.Message role="user">
              <Message.MessageAvatar>YO</Message.MessageAvatar>
              <Message.MessageContent className="items-end">
                <Bubble.Bubble role="user">
                  Install the {styleName} button and dialog components and check
                  the build.
                </Bubble.Bubble>
                <Message.MessageTimestamp>Just now</Message.MessageTimestamp>
              </Message.MessageContent>
            </Message.Message>

            <Message.Message role="assistant">
              <Message.MessageAvatar>AI</Message.MessageAvatar>
              <Message.MessageContent>
                <Bubble.Bubble role="assistant">
                  Done! Both components and their transitive dependencies were
                  compiled cleanly across all 5 styles{" "}
                  <Marker.MarkerGroup>
                    <Marker.Marker>1</Marker.Marker>
                    <Marker.Marker>2</Marker.Marker>
                  </Marker.MarkerGroup>
                  .
                </Bubble.Bubble>
                <CodeBlock.CodeBlock
                  language="bash"
                  filename="terminal"
                  code={`pnpm dlx polycn init --style ${styleName}\npnpm dlx polycn add button dialog`}
                  showLineNumbers
                />
                <Message.MessageTimestamp>Just now</Message.MessageTimestamp>
              </Message.MessageContent>
            </Message.Message>
          </MessageScroller.MessageScroller>

          <Attachment.AttachmentList>
            <Attachment.Attachment>
              <Attachment.AttachmentPreview />
              <Attachment.AttachmentInfo>
                <Attachment.AttachmentName>polycn.json</Attachment.AttachmentName>
                <Attachment.AttachmentMeta>1.2 KB</Attachment.AttachmentMeta>
              </Attachment.AttachmentInfo>
              <Attachment.AttachmentRemove />
            </Attachment.Attachment>
            <Attachment.Attachment>
              <Attachment.AttachmentPreview />
              <Attachment.AttachmentInfo>
                <Attachment.AttachmentName>registry.json</Attachment.AttachmentName>
                <Attachment.AttachmentMeta>142 KB</Attachment.AttachmentMeta>
              </Attachment.AttachmentInfo>
              <Attachment.AttachmentRemove />
            </Attachment.Attachment>
          </Attachment.AttachmentList>

          <InputGroup.InputGroup>
            <InputGroup.InputGroupAddon align="inline-start">
              <Paperclip />
            </InputGroup.InputGroupAddon>
            <InputGroup.InputGroupInput
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Ask Copilot in ${styleName} mode...`}
            />
            <InputGroup.InputGroupAddon align="inline-end">
              <InputGroup.InputGroupButton aria-label="Send">
                <Send />
              </InputGroup.InputGroupButton>
            </InputGroup.InputGroupAddon>
          </InputGroup.InputGroup>
        </Card.CardContent>
      </Card.Card>

      {/* Agent Trace + Questionnaire */}
      <div className="space-y-4">
        <Trace.Trace>
          <Trace.TraceItem
            title="validate_recipes"
            duration="38ms"
            status="success"
            defaultOpen
          >
            Verified 340 recipes against 68 component schemas (0 warnings).
          </Trace.TraceItem>
          <Trace.TraceItem
            title="compile_registry"
            duration="124ms"
            status="success"
          >
            Emitted dist/r/{styleName}/*.json + registry.json
          </Trace.TraceItem>
          <Trace.TraceItem
            title="smoke_tests"
            duration="2.1s"
            status="running"
          />
        </Trace.Trace>

        <Questionnaire.Questionnaire>
          <Questionnaire.QuestionnaireHeader>
            <Questionnaire.QuestionnaireTitle>
              Preferred deploy target?
            </Questionnaire.QuestionnaireTitle>
            <Questionnaire.QuestionnaireDescription>
              Select where to publish your static registry.
            </Questionnaire.QuestionnaireDescription>
          </Questionnaire.QuestionnaireHeader>
          <Questionnaire.QuestionnaireOptions>
            {[
              { id: "crystal", label: "Vercel Static Edge" },
              { id: "cf", label: "Cloudflare Pages" },
              { id: "gh", label: "GitHub Pages" },
            ].map((opt) => (
              <Questionnaire.QuestionnaireOption
                key={opt.id}
                selected={choice === opt.id}
                onClick={() => setChoice(opt.id)}
              >
                {opt.label}
              </Questionnaire.QuestionnaireOption>
            ))}
          </Questionnaire.QuestionnaireOptions>
          <Questionnaire.QuestionnaireFooter>
            <ButtonGroup.ButtonGroup>
              <ButtonGroup.ButtonGroupText>Output</ButtonGroup.ButtonGroupText>
              <Button.Button variant="outline" size="sm">
                JSON
              </Button.Button>
              <Button.Button variant="outline" size="sm">
                TSX
              </Button.Button>
            </ButtonGroup.ButtonGroup>
          </Questionnaire.QuestionnaireFooter>
        </Questionnaire.Questionnaire>
      </div>
    </div>
  )
}
