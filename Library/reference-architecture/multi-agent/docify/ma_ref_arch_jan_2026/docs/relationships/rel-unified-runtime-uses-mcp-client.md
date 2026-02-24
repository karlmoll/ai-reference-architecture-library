---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-unified-runtime-uses-mcp-client
id: "rel-unified-runtime-uses-mcp-client"
title: "Rel Unified Runtime Uses Mcp Client"
---

# Rel Unified Runtime Uses Mcp Client

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-unified-runtime-uses-mcp-client</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The runtime uses the MCP client to access externally hosted MCP capabilities.</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>mTLS</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
unified-agent-runtime -- Connects --> mcp-client-tool;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
