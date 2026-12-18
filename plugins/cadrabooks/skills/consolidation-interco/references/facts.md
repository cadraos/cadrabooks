# Result facts

| Fact | Returned by | Say |
|---|---|---|
| not_allowed / entity_outside_conversation | entity tools | This chat is limited to one entity; start a chat on the other entity. |
| derived figures (sum, difference, subtotal) | run_tools_script return value | A figure the script computes and returns is a returned figure; arithmetic written only in the reply is not. Adding decimals in JavaScript can return 0.30000000000000004; Number(x.toFixed(2)) returns 0.3. |
