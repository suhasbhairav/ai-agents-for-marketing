"use client";

import { useMemo, useRef, useState } from "react";
import { Bot, CheckCircle2, Clock3, Database, History, Play, Send, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const starterPrompts = [
  "Find my highest-impact marketing opportunity.",
  "Which leads are engaged but not converting?",
  "Find stalled deals that need nurturing.",
  "Create a customer-reactivation audience.",
  "Generate an email campaign from the top opportunity.",
  "Analyse our lifecycle-stage funnel.",
  "Show all assumptions behind your recommendation.",
];

const initialMessages = [
  {
    id: "welcome",
    role: "assistant",
    content: "Ask me to analyse CRM opportunities, create an audience, generate a campaign draft, or explain the evidence. I will trigger specialist agents and show the run trace here.",
  },
];

export function AgentWorkspace({ registeredAgents }) {
  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [activeRun, setActiveRun] = useState(null);
  const [runHistory, setRunHistory] = useState([]);
  const [error, setError] = useState("");
  const inputRef = useRef(null);
  const localIdRef = useRef(0);

  const visibleAgents = activeRun?.spawnedAgents || registeredAgents.slice(0, 6).map((agent) => ({ ...agent, status: "idle" }));
  const visibleTools = activeRun?.toolCalls || [];
  const latestArtifacts = activeRun?.artifacts || {};
  const modeLabel = {
    "openai-agents-sdk": "OpenAI Agents SDK",
    "deterministic-services": "Deterministic CRM services",
    "guardrail-blocked": "Guardrail blocked",
    "direct-explanation": "Direct answer",
  }[activeRun?.executionMode] || "Ready";

  async function sendMessage(text = input) {
    const trimmed = text.trim();
    if (!trimmed || isRunning) return;
    setError("");
    setInput("");
    setIsRunning(true);
    localIdRef.current += 1;
    const userMessage = { id: `local-${localIdRef.current}`, role: "user", content: trimmed };
    const runningMessage = { id: `running-${localIdRef.current}`, role: "assistant", content: "Creating orchestration run, selecting specialist agents, and querying CRM-grounded tools..." };
    setMessages((current) => [...current, userMessage, runningMessage]);
    const pendingRun = {
      id: "starting",
      status: "running",
      intent: "detecting",
      spawnedAgents: [{ id: "orchestrator", label: "MarketingOS orchestrator", status: "running", purpose: "Detecting intent and creating run plan" }],
      toolCalls: [],
      artifacts: {},
      executionMode: "starting",
    };
    setActiveRun(pendingRun);

    try {
      const response = await fetch("/api/agent/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          ...(conversationId ? { conversationId } : {}),
        }),
      });
      const payload = await response.json();
      if (!payload.success) throw new Error(payload.error?.message || "Agent run failed.");

      setConversationId(payload.data.conversationId);
      setActiveRun(payload.data.run);
      setRunHistory((current) => [payload.data.run, ...current].slice(0, 8));
      setMessages(payload.data.messages);
    } catch (runError) {
      setError(runError instanceof Error ? runError.message : "Agent run failed.");
      setMessages((current) => current.filter((message) => !String(message.id).startsWith("running-")));
    } finally {
      setIsRunning(false);
      inputRef.current?.focus();
    }
  }

  function onKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  const runSummary = useMemo(() => {
    if (!activeRun) return "No run yet";
    if (activeRun.status === "running") return "Running";
    return `${activeRun.spawnedAgents?.length || 0} agents · ${activeRun.toolCalls?.length || 0} tools · ${activeRun.durationMs || 0}ms`;
  }, [activeRun]);

  return (
    <div className="grid min-h-[720px] gap-4 lg:grid-cols-[280px_1fr_360px]">
      <Card className="p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-950">Agent Tasks</h2>
          <Badge tone={isRunning ? "amber" : "teal"}>{isRunning ? "running" : "ready"}</Badge>
        </div>
        <div className="grid gap-2">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendMessage(prompt)}
              disabled={isRunning}
              className="rounded-md border border-slate-200 p-3 text-left text-sm text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-md bg-slate-100 p-3 text-xs leading-5 text-slate-600">
          The agent can create drafts, audiences and approval requests. It cannot send, publish, enroll contacts or change HubSpot consent.
        </div>
        <div className="mt-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-950">
            <History className="h-4 w-4" />
            Run History
          </div>
          <div className="grid gap-2">
            {runHistory.length ? runHistory.map((run) => (
              <button
                key={run.id}
                type="button"
                onClick={() => setActiveRun(run)}
                className="rounded-md border border-slate-200 p-3 text-left hover:bg-slate-50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-semibold text-slate-900">{run.intent}</span>
                  <Badge tone={run.status === "blocked" ? "rose" : "teal"}>{run.status}</Badge>
                </div>
                <p className="mt-1 truncate text-xs text-slate-500">{run.id}</p>
                <p className="mt-1 text-xs text-slate-500">{run.spawnedAgents?.length || 0} agents · {run.toolCalls?.length || 0} tools</p>
              </button>
            )) : (
              <div className="rounded-md border border-dashed border-slate-200 p-3 text-xs text-slate-500">
                Runs will appear here after you send a prompt.
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card className="flex min-h-[720px] flex-col">
        <div className="flex items-center justify-between border-b border-slate-100 p-4">
          <div>
            <h2 className="font-semibold text-slate-950">Live Agent Conversation</h2>
            <p className="text-xs text-slate-500">{runSummary}</p>
          </div>
          <Badge tone={activeRun?.executionMode === "openai-agents-sdk" ? "teal" : activeRun?.executionMode === "guardrail-blocked" ? "rose" : "blue"}>{modeLabel}</Badge>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((message) => (
            <Message key={message.id} role={message.role} text={message.content} />
          ))}
          {activeRun ? <ExecutionTrace run={activeRun} /> : null}
          {error ? <div className="rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div> : null}
          {latestArtifacts.campaign ? <CampaignArtifact campaign={latestArtifacts.campaign} /> : null}
          {latestArtifacts.audience ? <AudienceArtifact audience={latestArtifacts.audience} /> : null}
        </div>

        <form
          className="flex items-end gap-2 border-t border-slate-100 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            className="min-h-11 flex-1 resize-none rounded-md border border-slate-200 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            aria-label="Message"
            placeholder="Ask about opportunities, audiences or campaigns. Press Enter to send."
            rows={1}
          />
          <Button type="submit" disabled={isRunning || !input.trim()} className="h-11 w-11 px-0" aria-label="Send">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>

      <Card className="p-4">
        <h2 className="mb-4 font-semibold text-slate-950">Run Inspector</h2>
        <div className="grid gap-4">
          <InspectorBlock icon={<Play className="h-4 w-4" />} title="Run">
            <p>ID: {activeRun?.id || "No run yet"}</p>
            <p>Status: {activeRun?.status || "idle"}</p>
            <p>Intent: {activeRun?.intent || "none"}</p>
          </InspectorBlock>

          <InspectorBlock icon={<Bot className="h-4 w-4" />} title="Agents Triggered">
            {visibleAgents.length ? <div className="grid gap-2">
              {visibleAgents.map((agent) => (
                <div key={agent.runAgentId || agent.id} className="rounded-md border border-slate-200 p-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-slate-900">{agent.label}</span>
                    <Status status={agent.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{agent.purpose}</p>
                </div>
              ))}
            </div> : <p>No specialist agents were needed for this direct answer.</p>}
          </InspectorBlock>

          <InspectorBlock icon={<Wrench className="h-4 w-4" />} title="Tool Activity">
            {visibleTools.length ? (
              <div className="grid gap-2">
                {visibleTools.map((tool) => (
                  <div key={tool.id} className="rounded-md bg-slate-100 p-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800">{tool.name}</span>
                      <span className="text-slate-500">{tool.durationMs}ms</span>
                    </div>
                    <p className="mt-1 truncate text-slate-500">{JSON.stringify(tool.output)}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No tools executed yet.</p>
            )}
          </InspectorBlock>

          <InspectorBlock icon={<ShieldCheck className="h-4 w-4" />} title="Approval Guardrails">
            <p>No campaign is sent automatically.</p>
            <p>Consent and suppression exclusions stay locked.</p>
            <p>Human approval is mandatory.</p>
          </InspectorBlock>
        </div>
      </Card>
    </div>
  );
}

function Message({ role, text }) {
  const isUser = role === "user";
  return (
    <div className={isUser ? "ml-auto max-w-2xl rounded-lg bg-slate-900 p-4 text-sm leading-6 text-white" : "max-w-2xl rounded-lg bg-slate-100 p-4 text-sm leading-6 text-slate-700"}>
      {text}
    </div>
  );
}

function ExecutionTrace({ run }) {
  const agents = run.spawnedAgents || [];
  const tools = run.toolCalls || [];
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 font-semibold text-slate-950">
            <Play className="h-4 w-4 text-teal-700" />
            Agent Execution Trace
          </div>
          <p className="mt-1 text-xs text-slate-500">Run ID: {run.id} · Intent: {run.intent} · Mode: {run.executionMode || "starting"}</p>
        </div>
        <Badge tone={run.status === "blocked" ? "rose" : run.status === "running" ? "amber" : "teal"}>{run.status}</Badge>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-slate-500">Agents running in this run</p>
          <div className="grid gap-2">
            {agents.length ? agents.map((agent) => (
              <div key={agent.runAgentId || agent.id} className="rounded-md border border-slate-200 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Bot className="h-4 w-4 shrink-0 text-teal-700" />
                    <span className="truncate text-sm font-medium text-slate-900">{agent.label}</span>
                  </div>
                  <Status status={agent.status} />
                </div>
                <p className="mt-1 text-xs text-slate-500">{agent.purpose}</p>
              </div>
            )) : (
              <div className="rounded-md border border-dashed border-slate-200 p-3 text-xs text-slate-500">
                No specialist agents were triggered because this was a direct product/workspace question.
              </div>
            )}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-slate-500">Tools called by agents</p>
          <div className="grid gap-2">
            {tools.length ? tools.map((tool) => (
              <div key={tool.id} className="rounded-md bg-slate-100 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Wrench className="h-4 w-4 shrink-0 text-slate-600" />
                    <span className="truncate text-sm font-medium text-slate-900">{tool.name}</span>
                  </div>
                  <span className="text-xs text-slate-500">{tool.durationMs}ms</span>
                </div>
                <p className="mt-1 truncate text-xs text-slate-500">{JSON.stringify(tool.output)}</p>
              </div>
            )) : (
              <div className="rounded-md border border-dashed border-slate-200 p-3 text-xs text-slate-500">
                Tool calls will appear as soon as the run starts.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function InspectorBlock({ icon, title, children }) {
  return (
    <section className="rounded-md border border-slate-200 p-3 text-sm text-slate-600">
      <div className="mb-2 flex items-center gap-2 font-medium text-slate-900">{icon}{title}</div>
      {children}
    </section>
  );
}

function Status({ status }) {
  if (status === "completed") return <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700"><CheckCircle2 className="h-3 w-3" /> done</span>;
  if (status === "running") return <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700"><Clock3 className="h-3 w-3" /> running</span>;
  return <span className="text-xs font-medium text-slate-500">idle</span>;
}

function CampaignArtifact({ campaign }) {
  return (
    <div className="rounded-lg border border-teal-200 bg-teal-50 p-4">
      <div className="mb-2 flex items-center gap-2 font-semibold text-teal-950">
        <Sparkles className="h-4 w-4" />
        Campaign Draft Created
      </div>
      <p className="text-sm text-teal-900">{campaign.content.campaignName}</p>
      <p className="mt-2 text-xs text-teal-800">Subject lines: {campaign.content.subjectLines.join(" / ")}</p>
      <p className="mt-2 whitespace-pre-line rounded-md bg-white/70 p-3 text-sm text-teal-950">{campaign.content.bodyText}</p>
    </div>
  );
}

function AudienceArtifact({ audience }) {
  return (
    <div className="rounded-lg border border-sky-200 bg-sky-50 p-4">
      <div className="mb-2 flex items-center gap-2 font-semibold text-sky-950">
        <Database className="h-4 w-4" />
        Audience Preview Created
      </div>
      <p className="text-sm text-sky-900">Estimated size: {audience.estimatedSize}</p>
      <p className="mt-2 text-xs text-sky-800">Locked exclusions: {audience.mandatoryExclusions.join(", ")}</p>
    </div>
  );
}
