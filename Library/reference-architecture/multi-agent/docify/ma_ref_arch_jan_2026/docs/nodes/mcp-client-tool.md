---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: mcp-client-tool
id: "mcp-client-tool"
title: "MCP Client"
---

# MCP Client

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>mcp-client-tool</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>MCP Client</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Secure bridge from runtime to approved external MCP services.</td>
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
mcp-client-tool[mcp-client-tool]:::highlight;
tools-layer -- Composed Of --> mcp-client-tool;
unified-agent-runtime -- Connects --> mcp-client-tool;
mcp-client-tool -- Connects --> mcp-gateway;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
