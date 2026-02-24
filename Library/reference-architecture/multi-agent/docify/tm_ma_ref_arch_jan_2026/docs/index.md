---
architecture: ../../../tm_ma_ref_arch_jan_2026.architecture.json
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

        subgraph maestro-threat-model["MAESTRO Threat Model"]
        direction TB
                subgraph agent-gateway-layer["Agent Gateway Layer"]
                direction TB
                    T5["T5 Agent Registry Poisoning"]:::node
                    T6["T6 Gateway Bypass"]:::node
                    T7["T7 Policy Evasion"]:::node
                end
                class agent-gateway-layer boundary
                subgraph agent-layer["Agent Layer"]
                direction TB
                    T10["T10 Insecure Tool Execution"]:::node
                    T11["T11 Agent Resource Exhaustion"]:::node
                    T12["T12 Inter Agent Compromise"]:::node
                    T8["T8 Goal Manipulation"]:::node
                    T9["T9 Compromise of a Supervisor Agent"]:::node
                end
                class agent-layer boundary
                subgraph evaluation-layer["Evaluation Layer"]
                direction TB
                    T21["T21 Feedback Manipulation"]:::node
                    T22["T22 Bypassing Human Supervision"]:::node
                end
                class evaluation-layer boundary
                subgraph knowledge-layer["Knowledge Layer"]
                direction TB
                    T13["T13 Data Poisoning"]:::node
                    T14["T14 Data Leakage"]:::node
                end
                class knowledge-layer boundary
                subgraph llm-layer["LLM Layer"]
                direction TB
                    T15["T15 Model Theft"]:::node
                    T16["T16 Malicious Model Registration"]:::node
                    T17["T17 Prompt Injection"]:::node
                end
                class llm-layer boundary
                subgraph mcp-layer["MCP Layer"]
                direction TB
                    T18["T18 Compromised MCP Server"]:::node
                    T19["T19 MCP Registry Poisoning"]:::node
                    T20["T20 MCP Gateway Bypass"]:::node
                end
                class mcp-layer boundary
                subgraph observability-layer["Observability Layer"]
                direction TB
                    T23["T23 Log Tampering"]:::node
                    T24["T24 Alert Fatigue"]:::node
                end
                class observability-layer boundary
                subgraph user-interaction-layer["User Interaction Layer"]
                direction TB
                    T1["T1 Malicious User Input"]:::node
                    T2["T2 User Impersonation"]:::node
                    T3["T3 Denial of Service (DoS)"]:::node
                    T4["T4 Insecure Output Generation"]:::node
                end
                class user-interaction-layer boundary
        end
        class maestro-threat-model boundary





```

## Nodes
- [MAESTRO Threat Model](nodes/maestro-threat-model)
- [User Interaction Layer](nodes/user-interaction-layer)
- [Agent Gateway Layer](nodes/agent-gateway-layer)
- [Agent Layer](nodes/agent-layer)
- [Knowledge Layer](nodes/knowledge-layer)
- [LLM Layer](nodes/llm-layer)
- [MCP Layer](nodes/mcp-layer)
- [Evaluation Layer](nodes/evaluation-layer)
- [Observability Layer](nodes/observability-layer)
- [T1 Malicious User Input](nodes/T1)
- [T2 User Impersonation](nodes/T2)
- [T3 Denial of Service (DoS)](nodes/T3)
- [T4 Insecure Output Generation](nodes/T4)
- [T5 Agent Registry Poisoning](nodes/T5)
- [T6 Gateway Bypass](nodes/T6)
- [T7 Policy Evasion](nodes/T7)
- [T8 Goal Manipulation](nodes/T8)
- [T9 Compromise of a Supervisor Agent](nodes/T9)
- [T10 Insecure Tool Execution](nodes/T10)
- [T11 Agent Resource Exhaustion](nodes/T11)
- [T12 Inter Agent Compromise](nodes/T12)
- [T13 Data Poisoning](nodes/T13)
- [T14 Data Leakage](nodes/T14)
- [T15 Model Theft](nodes/T15)
- [T16 Malicious Model Registration](nodes/T16)
- [T17 Prompt Injection](nodes/T17)
- [T18 Compromised MCP Server](nodes/T18)
- [T19 MCP Registry Poisoning](nodes/T19)
- [T20 MCP Gateway Bypass](nodes/T20)
- [T21 Feedback Manipulation](nodes/T21)
- [T22 Bypassing Human Supervision](nodes/T22)
- [T23 Log Tampering](nodes/T23)
- [T24 Alert Fatigue](nodes/T24)

## Relationships
- [Rel Threat Model Composed Of Layers](relationships/rel-threat-model-composed-of-layers)
- [Rel User Interaction Threats](relationships/rel-user-interaction-threats)
- [Rel Agent Gateway Threats](relationships/rel-agent-gateway-threats)
- [Rel Agent Layer Threats](relationships/rel-agent-layer-threats)
- [Rel Knowledge Layer Threats](relationships/rel-knowledge-layer-threats)
- [Rel Llm Layer Threats](relationships/rel-llm-layer-threats)
- [Rel Mcp Layer Threats](relationships/rel-mcp-layer-threats)
- [Rel Evaluation Layer Threats](relationships/rel-evaluation-layer-threats)
- [Rel Observability Layer Threats](relationships/rel-observability-layer-threats)

## Flows
- [Layered Threat Analysis Flow](flows/layered-threat-analysis-flow)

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
            <td>tm_ma_ref_arch_jan_2026.md, tm_ma_ref_arch_feb_2026.drawio, ma_ref_arch_jan_2026.md</td>
        </tr>
        <tr>
            <th>Generated With</th>
            <td>CALM CLI, CALM AI Architecture Creation Guide, CALM AI Node Creation Guide, CALM AI Relationship Creation Guide, CALM AI Control Creation Guide, CALM AI Metadata Creation Guide</td>
        </tr>
        <tr>
            <th>Generated On</th>
            <td>2026-02-23</td>
        </tr>
        <tr>
            <th>Threat Count</th>
            <td>24</td>
        </tr>
        <tr>
            <th>Control Count</th>
            <td>27</td>
        </tr>
        <tr>
            <th>Layer Count</th>
            <td>8</td>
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
