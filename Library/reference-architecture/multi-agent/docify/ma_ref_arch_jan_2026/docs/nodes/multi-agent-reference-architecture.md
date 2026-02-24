---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: multi-agent-reference-architecture
id: "multi-agent-reference-architecture"
title: "Multi-Agent Reference Architecture"
---

# Multi-Agent Reference Architecture

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>multi-agent-reference-architecture</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Multi-Agent Reference Architecture</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Top-level container for all architecture layers.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>ecosystem</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
multi-agent-reference-architecture[multi-agent-reference-architecture]:::highlight;
multi-agent-reference-architecture -- Composed Of --> user-interaction-layer;
multi-agent-reference-architecture -- Composed Of --> agent-gateway-layer;
multi-agent-reference-architecture -- Composed Of --> agent-layer;
multi-agent-reference-architecture -- Composed Of --> knowledge-layer;
multi-agent-reference-architecture -- Composed Of --> llm-layer;
multi-agent-reference-architecture -- Composed Of --> mcp-layer;
multi-agent-reference-architecture -- Composed Of --> evaluation-layer;
multi-agent-reference-architecture -- Composed Of --> observability-layer;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
