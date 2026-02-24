---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-agent-gateway-applies-guardrails
id: "rel-agent-gateway-applies-guardrails"
title: "Rel Agent Gateway Applies Guardrails"
---

# Rel Agent Gateway Applies Guardrails

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-agent-gateway-applies-guardrails</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Gateway requests are checked against zero-trust and policy controls.</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>HTTPS</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
agent-gateway -- Connects --> agent-gateway-guardrails;
classDef highlight fill:#f2bbae;
```

## Controls
### C2

Use a specialized AI security tool, integrated as part of a gateway (Agent, MCP, or LLM gateway) or as a standalone firewall, to inspect, validate and sanitize prompts and responses for content based threats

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
            <td><b>C2</b></td>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Requirement Url</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/control-requirement/maestro
                                    </td>
                        </tr>
                        <tr>
                            <td><b>$schema</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/control-requirement/maestro
                                    </td>
                        </tr>
                        <tr>
                            <td><b>$id</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C2
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C2
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C2
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Use a specialized AI security tool, integrated as part of a gateway (Agent, MCP, or LLM gateway) or as a standalone firewall, to inspect, validate and sanitize prompts and responses for content based threats
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                User Interaction Layer, 
                                LLM Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
                                T1, 
                                T17
                            </td>
                        </tr>
                        <tr>
                            <td><b>Reference Url</b></td>
                            <td>
                                https://github.com/finos/ai-reference-architecture-library/blob/main/Library/reference-architecture/multi-agent/tm_ma_ref_arch_jan_2026.md#1-controls-definition
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Implementation Guidance</b></td>
                            <td>
                                <table class="nested-table">
                                        <tbody>
                                        <tr>
                                            <td><b>Source</b></td>
                                            <td>
                                                tm_ma_ref_arch_jan_2026.md
                                                    </td>
                                        </tr>
                                        <tr>
                                            <td><b>Usage</b></td>
                                            <td>
                                                Attach this control to CALM nodes, relationships, or flows where mitigation is enforced.
                                                    </td>
                                        </tr>
                                        </tbody>
                                    </table>
                            </td>
                        </tr>
                        </tbody>
                    </table>
            </td>
        </tr>
        </tbody>
    </table>
</div>

### C5

Feed user activity and agent logs into a security analytics platform (SIEM) for behavioral analytics and anomaly detection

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
            <td><b>C5</b></td>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Requirement Url</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/control-requirement/maestro
                                    </td>
                        </tr>
                        <tr>
                            <td><b>$schema</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/control-requirement/maestro
                                    </td>
                        </tr>
                        <tr>
                            <td><b>$id</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C5
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C5
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C5
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Feed user activity and agent logs into a security analytics platform (SIEM) for behavioral analytics and anomaly detection
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                User Interaction Layer, 
                                Agent Gateway Layer, 
                                Agent Layer, 
                                LLM Layer, 
                                Evaluation Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
                                T2, 
                                T7, 
                                T12, 
                                T15, 
                                T21
                            </td>
                        </tr>
                        <tr>
                            <td><b>Reference Url</b></td>
                            <td>
                                https://github.com/finos/ai-reference-architecture-library/blob/main/Library/reference-architecture/multi-agent/tm_ma_ref_arch_jan_2026.md#1-controls-definition
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Implementation Guidance</b></td>
                            <td>
                                <table class="nested-table">
                                        <tbody>
                                        <tr>
                                            <td><b>Source</b></td>
                                            <td>
                                                tm_ma_ref_arch_jan_2026.md
                                                    </td>
                                        </tr>
                                        <tr>
                                            <td><b>Usage</b></td>
                                            <td>
                                                Attach this control to CALM nodes, relationships, or flows where mitigation is enforced.
                                                    </td>
                                        </tr>
                                        </tbody>
                                    </table>
                            </td>
                        </tr>
                        </tbody>
                    </table>
            </td>
        </tr>
        </tbody>
    </table>
</div>

### C13

Manage and version control all security policies (for authorization, content, behavior) as code in a version control system (Git)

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
            <td><b>C13</b></td>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Requirement Url</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/control-requirement/maestro
                                    </td>
                        </tr>
                        <tr>
                            <td><b>$schema</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/control-requirement/maestro
                                    </td>
                        </tr>
                        <tr>
                            <td><b>$id</b></td>
                            <td>
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C13
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C13
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C13
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Manage and version control all security policies (for authorization, content, behavior) as code in a version control system (Git)
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                Agent Gateway Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
                                T7
                            </td>
                        </tr>
                        <tr>
                            <td><b>Reference Url</b></td>
                            <td>
                                https://github.com/finos/ai-reference-architecture-library/blob/main/Library/reference-architecture/multi-agent/tm_ma_ref_arch_jan_2026.md#1-controls-definition
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Implementation Guidance</b></td>
                            <td>
                                <table class="nested-table">
                                        <tbody>
                                        <tr>
                                            <td><b>Source</b></td>
                                            <td>
                                                tm_ma_ref_arch_jan_2026.md
                                                    </td>
                                        </tr>
                                        <tr>
                                            <td><b>Usage</b></td>
                                            <td>
                                                Attach this control to CALM nodes, relationships, or flows where mitigation is enforced.
                                                    </td>
                                        </tr>
                                        </tbody>
                                    </table>
                            </td>
                        </tr>
                        </tbody>
                    </table>
            </td>
        </tr>
        </tbody>
    </table>
</div>


## Metadata
<p class="empty-message">No metadata defined.</p>
