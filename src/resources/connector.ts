/**
 * Monday.com through Deskline. One property per resource the Deskline
 * coverage data lists for this connector, each speaking unified
 * dispatch. Bind to an end user with the client's `forConsumer`.
 */
import type { DispatchTransport } from "./dispatch";
import { AccountsResource } from "./accounts";
import { ActivitiesResource } from "./activities";
import { CompaniesResource } from "./companies";
import { ContactsResource } from "./contacts";
import { CustomObjectSchemasResource } from "./custom-object-schemas";
import { CustomObjectsResource } from "./custom-objects";
import { DealsResource } from "./deals";
import { LeadsResource } from "./leads";
import { ListsResource } from "./lists";
import { NotesResource } from "./notes";
import { OpportunitiesResource } from "./opportunities";
import { PipelinesResource } from "./pipelines";
import { UsersResource } from "./users";
import { ItemsResource } from "./items";

export class MondayComConnector {
  readonly accounts: AccountsResource;
  readonly activities: ActivitiesResource;
  readonly companies: CompaniesResource;
  readonly contacts: ContactsResource;
  readonly customObjectSchemas: CustomObjectSchemasResource;
  readonly customObjects: CustomObjectsResource;
  readonly deals: DealsResource;
  readonly leads: LeadsResource;
  readonly lists: ListsResource;
  readonly notes: NotesResource;
  readonly opportunities: OpportunitiesResource;
  readonly pipelines: PipelinesResource;
  readonly users: UsersResource;
  readonly items: ItemsResource;

  constructor(transport: DispatchTransport, consumerId?: string) {
    this.accounts = new AccountsResource(transport, consumerId);
    this.activities = new ActivitiesResource(transport, consumerId);
    this.companies = new CompaniesResource(transport, consumerId);
    this.contacts = new ContactsResource(transport, consumerId);
    this.customObjectSchemas = new CustomObjectSchemasResource(transport, consumerId);
    this.customObjects = new CustomObjectsResource(transport, consumerId);
    this.deals = new DealsResource(transport, consumerId);
    this.leads = new LeadsResource(transport, consumerId);
    this.lists = new ListsResource(transport, consumerId);
    this.notes = new NotesResource(transport, consumerId);
    this.opportunities = new OpportunitiesResource(transport, consumerId);
    this.pipelines = new PipelinesResource(transport, consumerId);
    this.users = new UsersResource(transport, consumerId);
    this.items = new ItemsResource(transport, consumerId);
  }
}

/** Resources and operations for Monday.com, from Deskline coverage. */
export const RESOURCES = [
  {
    "resource": "accounts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "activities",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "companies",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "contacts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "custom-object-schemas",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "custom-objects",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "deals",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "leads",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "lists",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "notes",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "opportunities",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "pipelines",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "users",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "items",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  }
] as const;
