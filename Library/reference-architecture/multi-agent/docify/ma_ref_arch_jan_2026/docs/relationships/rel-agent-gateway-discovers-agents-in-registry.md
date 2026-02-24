---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
relationship-id: rel-agent-gateway-discovers-agents-in-registry
id: "rel-agent-gateway-discovers-agents-in-registry"
title: "Rel Agent Gateway Discovers Agents In Registry"
---

# Rel Agent Gateway Discovers Agents In Registry

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>rel-agent-gateway-discovers-agents-in-registry</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The gateway queries the registry for target agent capabilities and versions.</td>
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
agent-gateway -- Connects --> agent-registry;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
