---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: runtime-protection
id: "runtime-protection"
title: "Runtime Protection"
---

# Runtime Protection

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>runtime-protection</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Runtime Protection</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Real-time detection and prevention of unsafe or non-compliant execution.</td>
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
runtime-protection[runtime-protection]:::highlight;
evaluation-layer -- Composed Of --> runtime-protection;
unified-agent-runtime -- Connects --> runtime-protection;
classDef highlight fill:#f2bbae;
```

## Controls
### C15

Implement runtime monitoring to detect and alert on anomalous agent behavior or goal deviation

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
            <td><b>C15</b></td>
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
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C15
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C15
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C15
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Implement runtime monitoring to detect and alert on anomalous agent behavior or goal deviation
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                Agent Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
                                T8, 
                                T11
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

### C22

Implement resource quotas and limits (CPU, Memory, Execution time) within the agent runtime environment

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
            <td><b>C22</b></td>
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
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C22
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C22
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C22
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Implement resource quotas and limits (CPU, Memory, Execution time) within the agent runtime environment
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                Agent Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
                                T11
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

### C26

Enforce strict, non-bypassable workflows for tasks that require human supervision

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
            <td><b>C26</b></td>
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
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C26
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C26
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C26
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Enforce strict, non-bypassable workflows for tasks that require human supervision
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
                                T22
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
