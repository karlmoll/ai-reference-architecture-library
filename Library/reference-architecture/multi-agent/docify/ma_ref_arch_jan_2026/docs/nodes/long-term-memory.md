---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: long-term-memory
id: "long-term-memory"
title: "Long-Term Memory"
---

# Long-Term Memory

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>long-term-memory</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Long-Term Memory</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Durable memory for cross-session continuity and personalization.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>database</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
long-term-memory[long-term-memory]:::highlight;
unified-agent-runtime -- Composed Of --> long-term-memory;
long-term-memory -- Composed Of --> session-summaries;
long-term-memory -- Composed Of --> user-task-personalization;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
