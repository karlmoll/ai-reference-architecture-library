---
architecture: ../../../../ma_ref_arch_jan_2026.architecture.json
url-to-local-file-mapping: ../../../../file-mappings.json
node-id: user
id: "user"
title: "User"
---

# User

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>user</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>User</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Human or system actor that provides goals and evaluates outcomes.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>actor</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
user[user]:::highlight;
user-interaction-layer -- Composed Of --> user;
user -- Interacts --> application;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
