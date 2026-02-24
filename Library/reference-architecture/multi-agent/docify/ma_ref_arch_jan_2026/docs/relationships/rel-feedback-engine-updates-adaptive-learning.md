---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-feedback-engine-updates-adaptive-learning
id: "rel-feedback-engine-updates-adaptive-learning"
title: "Rel Feedback Engine Updates Adaptive Learning"
---

# Rel Feedback Engine Updates Adaptive Learning

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-feedback-engine-updates-adaptive-learning</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Feedback signals are used to improve adaptive learning behaviors.</td>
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
feedback-engine -- Connects --> runtime-adaptive-learning;
classDef highlight fill:#f2bbae;
```

## Controls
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
