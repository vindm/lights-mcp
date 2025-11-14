# API Package Guidelines

This package groups API hooks by entity. Use these conventions to keep the module consistent and discoverable.

## File layout

- Create a dedicated file per entity or sub-entity using `api-<entity>.ts`.
- Store hooks for nested resources in sub-entity files.
- Example entity files: `api-organization.ts`, `api-workspace.ts`.
- Example sub-entity files: `api-organization-member.ts`, `api-organization-workspace.ts`.

## Hook naming

- Follow the pattern `use<Action><Entity|Entities>`.
- Accepted actions include the standard CRUD verbs (Create, Read, Update, Delete) as well as domain-specific verbs such as `Accept`, `Send`, etc.
- Examples: `useReadOrganization`, `useReadOrganizations`, `useDeleteOrganization`, `useAcceptInvites`.

## Query keys

- Group all query key builders for an entity in a single object.
- Example :

```ts
const organizationQueryKeys = {
  members: (organizationId: string) => ['organization-members', organizationId]
};
```

## Types

Every hook defines its own response and argument types unless the hook returns or accepts `void`.

### Response

- Format: `Use<Action><Entity|Entities>Response`.

### Query arguments

- Format: `Use<Action><Entity|Entities>QueryArgs`.
- Always build these types with the `ApiQueryArgs` utility.
