---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: agent-collaboration-patterns
id: "agent-collaboration-patterns"
title: "Agent Collaboration Patterns"
---

# Agent Collaboration Patterns

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>agent-collaboration-patterns</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Agent Collaboration Patterns</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Reusable decomposition and routing strategies for multi-agent orchestration.</td>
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
agent-collaboration-patterns[agent-collaboration-patterns]:::highlight;
agent-layer -- Composed Of --> agent-collaboration-patterns;
agent-collaboration-patterns -- Composed Of --> supervisor-worker-pattern;
agent-collaboration-patterns -- Composed Of --> skills-based-routing-pattern;
agent-collaboration-patterns -- Composed Of --> agent-as-a-tool-pattern;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
