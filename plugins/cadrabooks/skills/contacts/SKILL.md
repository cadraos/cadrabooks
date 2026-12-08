---
name: contacts
description: Use to look up customers and suppliers and their defaults (accounts, tax rate, due terms) before drafting documents. Read only. Trigger: customer, supplier, vendor, contact, who is, default terms.
---

# contacts

Contacts are read only for you. Creating or changing one is done by the person.

## Tools
`list_contacts`, `get_contact`. Load deferred tools with get_tool_info, then call_tool.

## Steps
1. list_contacts with filter customers or suppliers and a search text; pass the entity.
2. get_contact for one record and its defaults for that entity.
3. If no match, say so and offer similar names from the list; never invent a contact.
4. Hand the defaults to the invoices-bills skill when a document follows.

## Hard musts
- Never offer to create, edit, merge or archive a contact.
- Do not repeat contact personal details beyond what the question needs.

Cases and result wording: references/cases.md, references/facts.md.
