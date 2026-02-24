---
architecture: ../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../file-mappings.json
id: index
title: Welcome to CALM Documentation
sidebar_position: 1
slug: /
---

# Welcome to CALM Documentation

This documentation is generated from the **CALM Architecture-as-Code** model.

## High Level Architecture
```mermaid
---
config:
  theme: base
  themeVariables:
    fontFamily: -apple-system, BlinkMacSystemFont, 'Segoe WPC', 'Segoe UI', system-ui, 'Ubuntu', sans-serif
    darkMode: false
    fontSize: 14px
    edgeLabelBackground: '#d5d7e1'
    lineColor: '#000000'
---
%%{init: {"layout": "elk", "flowchart": {"htmlLabels": false}}}%%
flowchart TB
classDef boundary fill:#e1e4f0,stroke:#204485,stroke-dasharray: 5 4,stroke-width:1px,color:#000000;
classDef node fill:#eef1ff,stroke:#007dff,stroke-width:1px,color:#000000;
classDef iface fill:#f0f0f0,stroke:#b6b6b6,stroke-width:1px,font-size:10px,color:#000000;
classDef highlight fill:#fdf7ec,stroke:#f0c060,stroke-width:1px,color:#000000;

        subgraph multi-agent-reference-architecture["Multi-Agent Reference Architecture"]
        direction TB
                subgraph agent-gateway-layer["Agent Gateway Layer"]
                direction TB
                    agent-registry["Agent Registry"]:::node
                    agent-gateway["Gateway"]:::node
                    agent-gateway-guardrails["Guardrails and Policies"]:::node
                end
                class agent-gateway-layer boundary
                subgraph agent-layer["Agent Layer"]
                direction TB
                        subgraph agent-collaboration-patterns["Agent Collaboration Patterns"]
                        direction TB
                            agent-as-a-tool-pattern["Agent as a Tool"]:::node
                            skills-based-routing-pattern["Skills-Based Routing"]:::node
                            supervisor-worker-pattern["Supervisor / Worker"]:::node
                        end
                        class agent-collaboration-patterns boundary
                        subgraph unified-agent-runtime["Unified Agent Runtime"]
                        direction TB
                            runtime-adaptive-learning["Adaptive Learning"]:::node
                            runtime-collaboration-handoff["Collaboration/Handoff"]:::node
                            runtime-secure-execution["Secure Execution"]:::node
                            runtime-state-management["State Management"]:::node
                            workspace-file-system["Workspace File System"]:::node
                                subgraph long-term-memory["Long-Term Memory"]
                                direction TB
                                    session-summaries["Session Summaries"]:::node
                                    user-task-personalization["User/Task Personalization"]:::node
                                end
                                class long-term-memory boundary
                                subgraph short-term-memory["Short-Term Memory"]
                                direction TB
                                    in-session-context-manager["In-Session Context Manager"]:::node
                                end
                                class short-term-memory boundary
                                subgraph tools-layer["Tools Layer"]
                                direction TB
                                    io-tool["I/O Tool"]:::node
                                    mcp-client-tool["MCP Client"]:::node
                                    shell-tool["Shell Tool"]:::node
                                    web-search-tool["Web Search Tool"]:::node
                                end
                                class tools-layer boundary
                        end
                        class unified-agent-runtime boundary
                end
                class agent-layer boundary
                subgraph evaluation-layer["Evaluation Layer"]
                direction TB
                    feedback-engine["Feedback Engine"]:::node
                    human-supervision["Human Supervision"]:::node
                    runtime-protection["Runtime Protection"]:::node
                end
                class evaluation-layer boundary
                subgraph knowledge-layer["Knowledge Layer"]
                direction TB
                    source-bases["Source Bases"]:::node
                    vector-databases["Vector DBs"]:::node
                end
                class knowledge-layer boundary
                subgraph llm-layer["LLM Layer"]
                direction TB
                    llm-gateway["LLM Gateway"]:::node
                    llm-guardrails["LLM Guardrails and Policies"]:::node
                    llm-zoo["LLM Zoo"]:::node
                    model-registry["Model Registry"]:::node
                end
                class llm-layer boundary
                subgraph mcp-layer["MCP Layer"]
                direction TB
                    mcp-gateway["MCP Gateway"]:::node
                    mcp-guardrails["MCP Guardrails and Policies"]:::node
                    mcp-server-registry["MCP Server Registry"]:::node
                    mcp-zoo["MCP Zoo"]:::node
                end
                class mcp-layer boundary
                subgraph observability-layer["Observability Layer"]
                direction TB
                    anomaly-detection["Anomaly Detection"]:::node
                    correlation-engine["Correlation Engine"]:::node
                    events["Events"]:::node
                    logs["Logs"]:::node
                    metrics["Metrics"]:::node
                    traces["Traces"]:::node
                end
                class observability-layer boundary
                subgraph user-interaction-layer["User Interaction Layer"]
                direction TB
                    application["Application"]:::node
                    user["User"]:::node
                end
                class user-interaction-layer boundary
        end
        class multi-agent-reference-architecture boundary


    user -->|Users provide objectives and receive outcomes through the application.| application
    application -->|The application forwards user tasks for governed agent routing.| agent-gateway
    agent-gateway -->|The gateway queries the registry for target agent capabilities and versions.| agent-registry
    agent-gateway -->|Gateway requests are checked against zero-trust and policy controls.| agent-gateway-guardrails
    agent-gateway -->|Validated requests are routed into the unified runtime.| unified-agent-runtime
    unified-agent-runtime -->|The runtime retrieves authoritative enterprise knowledge artifacts.| source-bases
    unified-agent-runtime -->|The runtime performs semantic retrieval over vectorized corpora.| vector-databases
    unified-agent-runtime -->|The runtime sends inference requests through the governed LLM gateway.| llm-gateway
    model-registry -->|Approved model inventory and policy metadata are consumed by the LLM gateway.| llm-gateway
    llm-gateway -->|LLM requests and outputs are filtered by LLM-specific guardrails.| llm-guardrails
    llm-gateway -->|The LLM gateway routes inference calls to approved model providers.| llm-zoo
    unified-agent-runtime -->|The runtime uses the MCP client to access externally hosted MCP capabilities.| mcp-client-tool
    mcp-client-tool -->|MCP tool calls are routed through the MCP gateway.| mcp-gateway
    mcp-server-registry -->|MCP server inventory and policies are consumed by the MCP gateway.| mcp-gateway
    mcp-gateway -->|MCP gateway requests are checked against MCP policy and auth controls.| mcp-guardrails
    mcp-gateway -->|The MCP gateway connects to approved MCP servers and tools.| mcp-zoo
    unified-agent-runtime -->|Execution outcomes are emitted to the feedback engine for quality assessment.| feedback-engine
    unified-agent-runtime -->|Runtime behavior is monitored for policy and safety violations.| runtime-protection
    feedback-engine -->|Feedback signals are used to improve adaptive learning behaviors.| runtime-adaptive-learning
    human-supervision -->|Human reviewers inspect or override application-presented outputs.| application
    unified-agent-runtime -->|The runtime returns composed and validated results to the application.| application
    application -->|User-facing interactions emit operational telemetry.| observability-layer
    agent-gateway -->|Gateway routing and policy decisions are emitted to observability.| observability-layer
    unified-agent-runtime -->|Agent execution traces and metrics are emitted to observability.| observability-layer
    knowledge-layer -->|Knowledge retrieval metrics and traces are emitted to observability.| observability-layer
    llm-layer -->|Model routing and inference telemetry are emitted to observability.| observability-layer
    mcp-layer -->|MCP connectivity and tool invocation telemetry are emitted to observability.| observability-layer
    evaluation-layer -->|Feedback, supervision, and runtime protection signals are emitted to observability.| observability-layer



```

## Nodes
- [Multi-Agent Reference Architecture](nodes/multi-agent-reference-architecture)
- [User Interaction Layer](nodes/user-interaction-layer)
- [User](nodes/user)
- [Application](nodes/application)
- [Agent Gateway Layer](nodes/agent-gateway-layer)
- [Agent Registry](nodes/agent-registry)
- [Gateway](nodes/agent-gateway)
- [Guardrails and Policies](nodes/agent-gateway-guardrails)
- [Agent Layer](nodes/agent-layer)
- [Agent Collaboration Patterns](nodes/agent-collaboration-patterns)
- [Supervisor / Worker](nodes/supervisor-worker-pattern)
- [Skills-Based Routing](nodes/skills-based-routing-pattern)
- [Agent as a Tool](nodes/agent-as-a-tool-pattern)
- [Unified Agent Runtime](nodes/unified-agent-runtime)
- [State Management](nodes/runtime-state-management)
- [Secure Execution](nodes/runtime-secure-execution)
- [Collaboration/Handoff](nodes/runtime-collaboration-handoff)
- [Adaptive Learning](nodes/runtime-adaptive-learning)
- [Workspace File System](nodes/workspace-file-system)
- [Tools Layer](nodes/tools-layer)
- [MCP Client](nodes/mcp-client-tool)
- [Shell Tool](nodes/shell-tool)
- [I/O Tool](nodes/io-tool)
- [Web Search Tool](nodes/web-search-tool)
- [Short-Term Memory](nodes/short-term-memory)
- [In-Session Context Manager](nodes/in-session-context-manager)
- [Long-Term Memory](nodes/long-term-memory)
- [Session Summaries](nodes/session-summaries)
- [User/Task Personalization](nodes/user-task-personalization)
- [Knowledge Layer](nodes/knowledge-layer)
- [Source Bases](nodes/source-bases)
- [Vector DBs](nodes/vector-databases)
- [LLM Layer](nodes/llm-layer)
- [Model Registry](nodes/model-registry)
- [LLM Gateway](nodes/llm-gateway)
- [LLM Guardrails and Policies](nodes/llm-guardrails)
- [LLM Zoo](nodes/llm-zoo)
- [MCP Layer](nodes/mcp-layer)
- [MCP Server Registry](nodes/mcp-server-registry)
- [MCP Gateway](nodes/mcp-gateway)
- [MCP Guardrails and Policies](nodes/mcp-guardrails)
- [MCP Zoo](nodes/mcp-zoo)
- [Evaluation Layer](nodes/evaluation-layer)
- [Feedback Engine](nodes/feedback-engine)
- [Human Supervision](nodes/human-supervision)
- [Runtime Protection](nodes/runtime-protection)
- [Observability Layer](nodes/observability-layer)
- [Logs](nodes/logs)
- [Traces](nodes/traces)
- [Metrics](nodes/metrics)
- [Events](nodes/events)
- [Anomaly Detection](nodes/anomaly-detection)
- [Correlation Engine](nodes/correlation-engine)

## Relationships
- [Rel Architecture Composed Of Layers](relationships/rel-architecture-composed-of-layers)
- [Rel User Interaction Layer Composed Of](relationships/rel-user-interaction-layer-composed-of)
- [Rel Agent Gateway Layer Composed Of](relationships/rel-agent-gateway-layer-composed-of)
- [Rel Agent Layer Composed Of](relationships/rel-agent-layer-composed-of)
- [Rel Agent Collaboration Patterns Composed Of](relationships/rel-agent-collaboration-patterns-composed-of)
- [Rel Unified Agent Runtime Composed Of](relationships/rel-unified-agent-runtime-composed-of)
- [Rel Tools Layer Composed Of](relationships/rel-tools-layer-composed-of)
- [Rel Short Term Memory Composed Of](relationships/rel-short-term-memory-composed-of)
- [Rel Long Term Memory Composed Of](relationships/rel-long-term-memory-composed-of)
- [Rel Knowledge Layer Composed Of](relationships/rel-knowledge-layer-composed-of)
- [Rel Llm Layer Composed Of](relationships/rel-llm-layer-composed-of)
- [Rel Mcp Layer Composed Of](relationships/rel-mcp-layer-composed-of)
- [Rel Evaluation Layer Composed Of](relationships/rel-evaluation-layer-composed-of)
- [Rel Observability Layer Composed Of](relationships/rel-observability-layer-composed-of)
- [Rel User Interacts With Application](relationships/rel-user-interacts-with-application)
- [Rel Application Submits Request To Agent Gateway](relationships/rel-application-submits-request-to-agent-gateway)
- [Rel Agent Gateway Discovers Agents In Registry](relationships/rel-agent-gateway-discovers-agents-in-registry)
- [Rel Agent Gateway Applies Guardrails](relationships/rel-agent-gateway-applies-guardrails)
- [Rel Agent Gateway Routes To Unified Runtime](relationships/rel-agent-gateway-routes-to-unified-runtime)
- [Rel Unified Runtime Queries Source Bases](relationships/rel-unified-runtime-queries-source-bases)
- [Rel Unified Runtime Queries Vector Databases](relationships/rel-unified-runtime-queries-vector-databases)
- [Rel Unified Runtime Calls Llm Gateway](relationships/rel-unified-runtime-calls-llm-gateway)
- [Rel Model Registry Feeds Llm Gateway](relationships/rel-model-registry-feeds-llm-gateway)
- [Rel Llm Gateway Enforces Guardrails](relationships/rel-llm-gateway-enforces-guardrails)
- [Rel Llm Gateway Calls Llm Zoo](relationships/rel-llm-gateway-calls-llm-zoo)
- [Rel Unified Runtime Uses Mcp Client](relationships/rel-unified-runtime-uses-mcp-client)
- [Rel Mcp Client Calls Mcp Gateway](relationships/rel-mcp-client-calls-mcp-gateway)
- [Rel Mcp Registry Feeds Mcp Gateway](relationships/rel-mcp-registry-feeds-mcp-gateway)
- [Rel Mcp Gateway Enforces Guardrails](relationships/rel-mcp-gateway-enforces-guardrails)
- [Rel Mcp Gateway Calls Mcp Zoo](relationships/rel-mcp-gateway-calls-mcp-zoo)
- [Rel Unified Runtime Sends Feedback Signals](relationships/rel-unified-runtime-sends-feedback-signals)
- [Rel Unified Runtime Monitored By Runtime Protection](relationships/rel-unified-runtime-monitored-by-runtime-protection)
- [Rel Feedback Engine Updates Adaptive Learning](relationships/rel-feedback-engine-updates-adaptive-learning)
- [Rel Human Supervision Reviews Application Output](relationships/rel-human-supervision-reviews-application-output)
- [Rel Unified Runtime Returns Response To Application](relationships/rel-unified-runtime-returns-response-to-application)
- [Rel User Interaction Emits Observability Data](relationships/rel-user-interaction-emits-observability-data)
- [Rel Agent Gateway Emits Observability Data](relationships/rel-agent-gateway-emits-observability-data)
- [Rel Agent Runtime Emits Observability Data](relationships/rel-agent-runtime-emits-observability-data)
- [Rel Knowledge Layer Emits Observability Data](relationships/rel-knowledge-layer-emits-observability-data)
- [Rel Llm Layer Emits Observability Data](relationships/rel-llm-layer-emits-observability-data)
- [Rel Mcp Layer Emits Observability Data](relationships/rel-mcp-layer-emits-observability-data)
- [Rel Evaluation Layer Emits Observability Data](relationships/rel-evaluation-layer-emits-observability-data)

## Flows
- [User Request Execution Flow](flows/user-request-execution-flow)
- [Safety, Evaluation, and Learning Flow](flows/safety-evaluation-and-learning-flow)

## Metadata
<div class="table-container">
    <table>
        <thead>
        <tr>
            <th>Key</th>
            <th>Value</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <th>Repository Path</th>
            <td>Library/reference-architecture/multi-agent</td>
        </tr>
        <tr>
            <th>Source Files</th>
            <td>ma_ref_arch_jan_2026.md, ma_ref_arch_jan_2026.drawio, ma_ref_arch_jan_2026.svg</td>
        </tr>
        <tr>
            <th>Generated With</th>
            <td>CALM CLI, CALM AI Architecture Creation Guide, CALM AI Node Creation Guide, CALM AI Relationship Creation Guide, CALM AI Interface Creation Guide, CALM AI Flow Creation Guide, CALM AI Control Creation Guide, CALM AI Metadata Creation Guide</td>
        </tr>
        <tr>
            <th>Generated On</th>
            <td>2026-02-23</td>
        </tr>
        <tr>
            <th>Control Framework</th>
            <td>MAESTRO</td>
        </tr>
        <tr>
            <th>Control Requirement Url</th>
            <td>https://ai-governance-framework.finos.org/calm/control-requirement/maestro</td>
        </tr>
        <tr>
            <th>Control File Mapping</th>
            <td>file-mappings.json</td>
        </tr>
        <tr>
            <th>Control Config Url Prefix</th>
            <td>https://ai-governance-framework.finos.org/calm/MAESTRO/</td>
        </tr>
        </tbody>
    </table>
</div>

## ADRs
_No ADRs defined._
