---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: supervisor-worker-pattern
id: "supervisor-worker-pattern"
title: "Supervisor / Worker"
---

# Supervisor / Worker

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>supervisor-worker-pattern</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Supervisor / Worker</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>A supervisory agent decomposes work and orchestrates specialist workers.</td>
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
supervisor-worker-pattern[supervisor-worker-pattern]:::highlight;
agent-collaboration-patterns -- Composed Of --> supervisor-worker-pattern;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
