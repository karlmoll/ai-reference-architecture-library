---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-observability-layer-composed-of
id: "rel-observability-layer-composed-of"
title: "Rel Observability Layer Composed Of"
---

# Rel Observability Layer Composed Of

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-observability-layer-composed-of</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Groups telemetry analysis and correlation capabilities.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
observability-layer -- Composed Of --> logs;
observability-layer -- Composed Of --> traces;
observability-layer -- Composed Of --> metrics;
observability-layer -- Composed Of --> events;
observability-layer -- Composed Of --> anomaly-detection;
observability-layer -- Composed Of --> correlation-engine;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
