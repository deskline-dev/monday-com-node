# Monday.com API reference

All Monday.com calls go through Deskline unified dispatch:

```
POST /v1/platform/dispatch
{ "serviceId": "monday-com", "category": "crm",
  "resource": "<resource>", "operation": "<operation>",
  "consumerId": "<end user id>", "record": { }, "id": "<record id>",
  "limit": 25, "cursor": "<cursor>", "scopes": ["<resource>:read"] }
```

List responses carry `data` plus a `pagination` block with
`nextCursor` and `hasMore`. Errors use the shared Deskline
envelope: `code`, `message`, `fix`, `guideUrl`, and `details`
with a `requestId`.

## Resources

### accounts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `accounts.list(params) and .listAll(params)` |
| get | `accounts.retrieve(id)` |
| create | `accounts.create(record)` |
| update | `accounts.update(id, record)` |
| void | `accounts.void(id)` |
| delete | `accounts.delete(id)` |
| batch | `accounts.batch(records, itemOperation)` |

### activities

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `activities.list(params) and .listAll(params)` |
| get | `activities.retrieve(id)` |
| create | `activities.create(record)` |
| update | `activities.update(id, record)` |
| void | `activities.void(id)` |
| delete | `activities.delete(id)` |
| batch | `activities.batch(records, itemOperation)` |

### companies

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `companies.list(params) and .listAll(params)` |
| get | `companies.retrieve(id)` |
| create | `companies.create(record)` |
| update | `companies.update(id, record)` |
| void | `companies.void(id)` |
| delete | `companies.delete(id)` |
| batch | `companies.batch(records, itemOperation)` |

### contacts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `contacts.list(params) and .listAll(params)` |
| get | `contacts.retrieve(id)` |
| create | `contacts.create(record)` |
| update | `contacts.update(id, record)` |
| void | `contacts.void(id)` |
| delete | `contacts.delete(id)` |
| batch | `contacts.batch(records, itemOperation)` |

### custom-object-schemas

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `customObjectSchemas.list(params) and .listAll(params)` |
| get | `customObjectSchemas.retrieve(id)` |
| create | `customObjectSchemas.create(record)` |
| update | `customObjectSchemas.update(id, record)` |
| void | `customObjectSchemas.void(id)` |
| delete | `customObjectSchemas.delete(id)` |
| batch | `customObjectSchemas.batch(records, itemOperation)` |

### custom-objects

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `customObjects.list(params) and .listAll(params)` |
| get | `customObjects.retrieve(id)` |
| create | `customObjects.create(record)` |
| update | `customObjects.update(id, record)` |
| void | `customObjects.void(id)` |
| delete | `customObjects.delete(id)` |
| batch | `customObjects.batch(records, itemOperation)` |

### deals

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `deals.list(params) and .listAll(params)` |
| get | `deals.retrieve(id)` |
| create | `deals.create(record)` |
| update | `deals.update(id, record)` |
| void | `deals.void(id)` |
| delete | `deals.delete(id)` |
| batch | `deals.batch(records, itemOperation)` |

### leads

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `leads.list(params) and .listAll(params)` |
| get | `leads.retrieve(id)` |
| create | `leads.create(record)` |
| update | `leads.update(id, record)` |
| void | `leads.void(id)` |
| delete | `leads.delete(id)` |
| batch | `leads.batch(records, itemOperation)` |

### lists

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `lists.list(params) and .listAll(params)` |
| get | `lists.retrieve(id)` |
| create | `lists.create(record)` |
| update | `lists.update(id, record)` |
| void | `lists.void(id)` |
| delete | `lists.delete(id)` |
| batch | `lists.batch(records, itemOperation)` |

### notes

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `notes.list(params) and .listAll(params)` |
| get | `notes.retrieve(id)` |
| create | `notes.create(record)` |
| update | `notes.update(id, record)` |
| void | `notes.void(id)` |
| delete | `notes.delete(id)` |
| batch | `notes.batch(records, itemOperation)` |

### opportunities

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `opportunities.list(params) and .listAll(params)` |
| get | `opportunities.retrieve(id)` |
| create | `opportunities.create(record)` |
| update | `opportunities.update(id, record)` |
| void | `opportunities.void(id)` |
| delete | `opportunities.delete(id)` |
| batch | `opportunities.batch(records, itemOperation)` |

### pipelines

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `pipelines.list(params) and .listAll(params)` |
| get | `pipelines.retrieve(id)` |
| create | `pipelines.create(record)` |
| update | `pipelines.update(id, record)` |
| void | `pipelines.void(id)` |
| delete | `pipelines.delete(id)` |
| batch | `pipelines.batch(records, itemOperation)` |

### users

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `users.list(params) and .listAll(params)` |
| get | `users.retrieve(id)` |
| create | `users.create(record)` |
| update | `users.update(id, record)` |
| void | `users.void(id)` |
| delete | `users.delete(id)` |
| batch | `users.batch(records, itemOperation)` |

### items

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `items.list(params) and .listAll(params)` |
| get | `items.retrieve(id)` |
| create | `items.create(record)` |
| update | `items.update(id, record)` |
| void | `items.void(id)` |
| delete | `items.delete(id)` |
| batch | `items.batch(records, itemOperation)` |

## Platform endpoints this client also uses

| Endpoint | Purpose |
| --- | --- |
| POST /v1/platform/dispatch | Every resource operation above |
| GET /v1/platform/coverage | Live coverage list for all connectors |
| GET /v1/end-users, POST /v1/end-users | End users for hosted connect |
| POST /v1/auth-sessions | Hosted connect sessions |
| GET /v1/webhook-endpoints, POST /v1/webhook-endpoints | Webhook endpoints |
| GET /health | Service health |
