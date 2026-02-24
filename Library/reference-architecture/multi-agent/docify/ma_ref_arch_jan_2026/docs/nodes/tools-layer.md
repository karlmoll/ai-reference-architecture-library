---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: tools-layer
id: "tools-layer"
title: "Tools Layer"
---

# Tools Layer

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>tools-layer</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Tools Layer</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Trusted built-in tool collection exposed to the runtime.</td>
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
tools-layer[tools-layer]:::highlight;
unified-agent-runtime -- Composed Of --> tools-layer;
tools-layer -- Composed Of --> mcp-client-tool;
tools-layer -- Composed Of --> shell-tool;
tools-layer -- Composed Of --> io-tool;
tools-layer -- Composed Of --> web-search-tool;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
