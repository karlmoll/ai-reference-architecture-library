---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: mcp-server-registry
id: "mcp-server-registry"
title: "MCP Server Registry"
---

# MCP Server Registry

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>mcp-server-registry</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>MCP Server Registry</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Catalog of approved MCP servers, capabilities, and constraints.</td>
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
mcp-server-registry[mcp-server-registry]:::highlight;
mcp-layer -- Composed Of --> mcp-server-registry;
mcp-server-registry -- Connects --> mcp-gateway;
classDef highlight fill:#f2bbae;
```

## Controls
### C8

Use a Policy-as-Code engine to enforce Attribute based access control (ABAC) policies for write access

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
            <td><b>C8</b></td>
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
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C8
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C8
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C8
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Use a Policy-as-Code engine to enforce Attribute based access control (ABAC) policies for write access
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                Agent Gateway Layer, 
                                Knowledge Layer, 
                                LLM Layer, 
                                MCP Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
                                T5, 
                                T13, 
                                T14, 
                                T15, 
                                T19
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

### C9

Log all critical changes to a centralized, write once, read many (WORM) system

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
            <td><b>C9</b></td>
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
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C9
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C9
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C9
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Log all critical changes to a centralized, write once, read many (WORM) system
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                Agent Gateway Layer, 
                                MCP Layer, 
                                Evaluation Layer, 
                                Observability Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
                                T5, 
                                T19, 
                                T22, 
                                T23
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

### C10

Implement automated configuration scanning to detect unauthorized changes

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
            <td><b>C10</b></td>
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
                                https://ai-governance-framework.finos.org/calm/MAESTRO/C10
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                C10
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Name</b></td>
                            <td>
                                MAESTRO C10
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Description</b></td>
                            <td>
                                Implement automated configuration scanning to detect unauthorized changes
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Layers</b></td>
                            <td>
                                Agent Gateway Layer, 
                                LLM Layer, 
                                MCP Layer
                            </td>
                        </tr>
                        <tr>
                            <td><b>Threats Mitigated</b></td>
                            <td>
                                T5, 
                                T16, 
                                T18, 
                                T19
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
