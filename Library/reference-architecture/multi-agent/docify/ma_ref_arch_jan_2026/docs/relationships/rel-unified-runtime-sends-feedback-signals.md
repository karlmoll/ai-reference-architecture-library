---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-unified-runtime-sends-feedback-signals
id: "rel-unified-runtime-sends-feedback-signals"
title: "Rel Unified Runtime Sends Feedback Signals"
---

# Rel Unified Runtime Sends Feedback Signals

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-unified-runtime-sends-feedback-signals</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Execution outcomes are emitted to the feedback engine for quality assessment.</td>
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
unified-agent-runtime -- Connects --> feedback-engine;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
