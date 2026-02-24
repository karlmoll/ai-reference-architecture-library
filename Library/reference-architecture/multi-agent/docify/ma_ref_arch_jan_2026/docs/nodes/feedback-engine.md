---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: feedback-engine
id: "feedback-engine"
title: "Feedback Engine"
---

# Feedback Engine

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>feedback-engine</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Feedback Engine</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Aggregates user, evaluator, and automated quality signals.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>service</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
feedback-engine[feedback-engine]:::highlight;
evaluation-layer -- Composed Of --> feedback-engine;
unified-agent-runtime -- Connects --> feedback-engine;
feedback-engine -- Connects --> runtime-adaptive-learning;
classDef highlight fill:#f2bbae;
```

## Controls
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

### C27

Implement a multi source feedback engine that aggregates and weighs signals from diverese sources (explicit user rating, implicit behavior, automated evaluation) to generate a trusted score for agent interactions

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
            <td><b>C27</b></td>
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
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C27
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C27
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C27
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Implement a multi source feedback engine that aggregates and weighs signals from diverese sources (explicit user rating, implicit behavior, automated evaluation) to generate a trusted score for agent interactions
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                Evaluation Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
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


## Metadata
<p class="empty-message">No metadata defined.</p>
