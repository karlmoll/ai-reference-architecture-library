---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: workspace-file-system
id: "workspace-file-system"
title: "Workspace File System"
---

# Workspace File System

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>workspace-file-system</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Workspace File System</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Sandboxed persistent storage used by agents for larger working artifacts.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>data-asset</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
workspace-file-system[workspace-file-system]:::highlight;
unified-agent-runtime -- Composed Of --> workspace-file-system;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
