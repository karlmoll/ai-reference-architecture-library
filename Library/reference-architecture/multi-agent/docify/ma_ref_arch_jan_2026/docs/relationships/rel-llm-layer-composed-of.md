---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-llm-layer-composed-of
id: "rel-llm-layer-composed-of"
title: "Rel Llm Layer Composed Of"
---

# Rel Llm Layer Composed Of

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-llm-layer-composed-of</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Groups model governance, routing, and model provider inventory.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
llm-layer -- Composed Of --> model-registry;
llm-layer -- Composed Of --> llm-gateway;
llm-layer -- Composed Of --> llm-guardrails;
llm-layer -- Composed Of --> llm-zoo;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
