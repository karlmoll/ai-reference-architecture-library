---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: runtime-state-management
id: "runtime-state-management"
title: "State Management"
---

# State Management

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>runtime-state-management</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>State Management</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Maintains task execution state to support pause, resume, and handoff.</td>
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
runtime-state-management[runtime-state-management]:::highlight;
unified-agent-runtime -- Composed Of --> runtime-state-management;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
