---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-architecture-composed-of-layers
id: "rel-architecture-composed-of-layers"
title: "Rel Architecture Composed Of Layers"
---

# Rel Architecture Composed Of Layers

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-architecture-composed-of-layers</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Defines the architecture as a set of layered capability domains.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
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
