# Result facts

| Fact | Returned by | Say |
|---|---|---|
| lock date | get_lock_dates | Entries on or before this date are closed. |
| derived figures (sum, difference, subtotal) | run_tools_script return value | A figure the script computes and returns is a returned figure; arithmetic written only in the reply is not. Adding decimals in JavaScript can return 0.30000000000000004; Number(x.toFixed(2)) returns 0.3. |
