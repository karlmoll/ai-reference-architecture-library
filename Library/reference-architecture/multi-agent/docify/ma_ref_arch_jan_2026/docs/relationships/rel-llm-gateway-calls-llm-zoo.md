---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-llm-gateway-calls-llm-zoo
id: "rel-llm-gateway-calls-llm-zoo"
title: "Rel Llm Gateway Calls Llm Zoo"
---

# Rel Llm Gateway Calls Llm Zoo

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-llm-gateway-calls-llm-zoo</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The LLM gateway routes inference calls to approved model providers.</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>HTTPS</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
llm-gateway -- Connects --> llm-zoo;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
