---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: runtime-adaptive-learning
id: "runtime-adaptive-learning"
title: "Adaptive Learning"
---

# Adaptive Learning

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>runtime-adaptive-learning</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Adaptive Learning</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Uses feedback to improve prompts, configurations, and tool-selection behavior.</td>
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
runtime-adaptive-learning[runtime-adaptive-learning]:::highlight;
unified-agent-runtime -- Composed Of --> runtime-adaptive-learning;
feedback-engine -- Connects --> runtime-adaptive-learning;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
