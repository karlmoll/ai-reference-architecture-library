---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: in-session-context-manager
id: "in-session-context-manager"
title: "In-Session Context Manager"
---

# In-Session Context Manager

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>in-session-context-manager</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>In-Session Context Manager</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Applies trimming and summarization for context length, latency, and cost control.</td>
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
in-session-context-manager[in-session-context-manager]:::highlight;
short-term-memory -- Composed Of --> in-session-context-manager;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
