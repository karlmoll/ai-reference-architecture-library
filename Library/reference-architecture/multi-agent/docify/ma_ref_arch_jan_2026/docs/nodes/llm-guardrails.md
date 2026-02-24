---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: llm-guardrails
id: "llm-guardrails"
title: "LLM Guardrails and Policies"
---

# LLM Guardrails and Policies

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>llm-guardrails</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>LLM Guardrails and Policies</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Pre- and post-inference safety, policy, and access control checks.</td>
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
llm-guardrails[llm-guardrails]:::highlight;
llm-layer -- Composed Of --> llm-guardrails;
llm-gateway -- Connects --> llm-guardrails;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
