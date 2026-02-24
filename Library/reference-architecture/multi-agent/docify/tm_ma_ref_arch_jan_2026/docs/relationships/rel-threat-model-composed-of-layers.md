---
architecture: ../../../../tm_ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-threat-model-composed-of-layers
id: "rel-threat-model-composed-of-layers"
title: "Rel Threat Model Composed Of Layers"
---

# Rel Threat Model Composed Of Layers

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-threat-model-composed-of-layers</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Defines the layered scope of the threat model.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
maestro-threat-model -- Composed Of --> user-interaction-layer;
maestro-threat-model -- Composed Of --> agent-gateway-layer;
maestro-threat-model -- Composed Of --> agent-layer;
maestro-threat-model -- Composed Of --> knowledge-layer;
maestro-threat-model -- Composed Of --> llm-layer;
maestro-threat-model -- Composed Of --> mcp-layer;
maestro-threat-model -- Composed Of --> evaluation-layer;
maestro-threat-model -- Composed Of --> observability-layer;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
