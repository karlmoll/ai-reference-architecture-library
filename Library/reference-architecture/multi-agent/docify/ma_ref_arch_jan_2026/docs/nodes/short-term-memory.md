---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: short-term-memory
id: "short-term-memory"
title: "Short-Term Memory"
---

# Short-Term Memory

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>short-term-memory</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Short-Term Memory</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Manages immediate context for active reasoning loops.</td>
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
short-term-memory[short-term-memory]:::highlight;
unified-agent-runtime -- Composed Of --> short-term-memory;
short-term-memory -- Composed Of --> in-session-context-manager;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
