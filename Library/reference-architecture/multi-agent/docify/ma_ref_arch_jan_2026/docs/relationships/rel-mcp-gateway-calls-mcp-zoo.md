---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-mcp-gateway-calls-mcp-zoo
id: "rel-mcp-gateway-calls-mcp-zoo"
title: "Rel Mcp Gateway Calls Mcp Zoo"
---

# Rel Mcp Gateway Calls Mcp Zoo

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-mcp-gateway-calls-mcp-zoo</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The MCP gateway connects to approved MCP servers and tools.</td>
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
mcp-gateway -- Connects --> mcp-zoo;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
