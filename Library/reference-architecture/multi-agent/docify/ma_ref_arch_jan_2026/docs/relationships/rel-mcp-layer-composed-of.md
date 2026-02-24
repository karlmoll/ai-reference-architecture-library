---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-mcp-layer-composed-of
id: "rel-mcp-layer-composed-of"
title: "Rel Mcp Layer Composed Of"
---

# Rel Mcp Layer Composed Of

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-mcp-layer-composed-of</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Groups MCP governance and external MCP provider inventory.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
mcp-layer -- Composed Of --> mcp-server-registry;
mcp-layer -- Composed Of --> mcp-gateway;
mcp-layer -- Composed Of --> mcp-guardrails;
mcp-layer -- Composed Of --> mcp-zoo;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
