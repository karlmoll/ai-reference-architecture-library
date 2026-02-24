---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: traces
id: "traces"
title: "Traces"
---

# Traces

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>traces</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Traces</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Distributed request tracing across layers and components.</td>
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
traces[traces]:::highlight;
observability-layer -- Composed Of --> traces;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
