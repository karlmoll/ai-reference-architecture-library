---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-mcp-registry-feeds-mcp-gateway
id: "rel-mcp-registry-feeds-mcp-gateway"
title: "Rel Mcp Registry Feeds Mcp Gateway"
---

# Rel Mcp Registry Feeds Mcp Gateway

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-mcp-registry-feeds-mcp-gateway</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>MCP server inventory and policies are consumed by the MCP gateway.</td>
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
mcp-server-registry -- Connects --> mcp-gateway;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
