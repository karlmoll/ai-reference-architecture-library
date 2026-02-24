---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: runtime-secure-execution
id: "runtime-secure-execution"
title: "Secure Execution"
---

# Secure Execution

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>runtime-secure-execution</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Secure Execution</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Intercepts and validates tool calls and credentials in a constrained runtime.</td>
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
runtime-secure-execution[runtime-secure-execution]:::highlight;
unified-agent-runtime -- Composed Of --> runtime-secure-execution;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
