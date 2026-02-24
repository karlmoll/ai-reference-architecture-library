---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: mcp-guardrails
id: "mcp-guardrails"
title: "MCP Guardrails and Policies"
---

# MCP Guardrails and Policies

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>mcp-guardrails</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>MCP Guardrails and Policies</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Authorization, parameter, and policy checks for MCP interactions.</td>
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
mcp-guardrails[mcp-guardrails]:::highlight;
mcp-layer -- Composed Of --> mcp-guardrails;
mcp-gateway -- Connects --> mcp-guardrails;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
