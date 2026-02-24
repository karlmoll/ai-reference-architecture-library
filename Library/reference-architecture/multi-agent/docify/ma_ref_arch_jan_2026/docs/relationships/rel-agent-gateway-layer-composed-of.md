---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-agent-gateway-layer-composed-of
id: "rel-agent-gateway-layer-composed-of"
title: "Rel Agent Gateway Layer Composed Of"
---

# Rel Agent Gateway Layer Composed Of

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-agent-gateway-layer-composed-of</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Groups agent ingress and policy enforcement components.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
agent-gateway-layer -- Composed Of --> agent-registry;
agent-gateway-layer -- Composed Of --> agent-gateway;
agent-gateway-layer -- Composed Of --> agent-gateway-guardrails;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
