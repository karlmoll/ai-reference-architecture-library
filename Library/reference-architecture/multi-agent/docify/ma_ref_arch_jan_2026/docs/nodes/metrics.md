---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: metrics
id: "metrics"
title: "Metrics"
---

# Metrics

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>metrics</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Metrics</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Latency, throughput, error, and resource telemetry.</td>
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
metrics[metrics]:::highlight;
observability-layer -- Composed Of --> metrics;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
