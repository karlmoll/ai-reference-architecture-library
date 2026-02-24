---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: llm-zoo
id: "llm-zoo"
title: "LLM Zoo"
---

# LLM Zoo

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>llm-zoo</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>LLM Zoo</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Collection of approved internal and external model endpoints.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>ecosystem</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
llm-zoo[llm-zoo]:::highlight;
llm-layer -- Composed Of --> llm-zoo;
llm-gateway -- Connects --> llm-zoo;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
