# Database design

MongoDB Atlas, accessed through Mongoose. Models live in `src/server/models/`, input schemas (zod) in `src/lib/schemas/`.

## Collections and relationships

```mermaid
erDiagram
    USER ||--o{ ADDRESS : has
    USER ||--o| CART : has
    USER ||--o{ ORDER : places
    USER ||--o{ INQUIRY : sends
    CATEGORY ||--o{ PRODUCT : groups
    PRODUCT ||--|{ VARIANT : "sold as (embedded)"
    CART ||--|{ CART_ITEM : "contains (embedded)"
    ORDER ||--|{ ORDER_ITEM : "snapshot (embedded)"
    ORDER ||--o{ PAYMENT : "paid by"
    PRODUCT ||--o{ INVENTORY_HISTORY : "stock changes"
    USER ||--o{ INVENTORY_HISTORY : "made by"
```

| Collection | Model file | What it stores | Indexes |
| --- | --- | --- | --- |
| `user` | (Better Auth) | Customers, staff and owners. Owned by the auth library; we add `role` and `phone`. No separate User model. | unique email |
| `categories` | `Category.ts` | Product type: Food, Treats, Accessories, Health & Care. | unique `slug`; `isActive + sortOrder` |
| `products` | `Product.ts` | Catalog. Pet type is a separate `petTypes` array, not part of the category. Each product has one or more **variants** (pack sizes) with their own SKU, price, sale price and stock. | unique `slug`; unique `variants.sku`; `status + petTypes`; `status + category`; text on `name + brand` |
| `carts` | `Cart.ts` | Saved cart for logged-in users: product, SKU, quantity. **No prices.** Guests keep their cart in the browser; it gets merged at login. | unique `user` |
| `addresses` | `Address.ts` | Saved delivery addresses. Always query with the logged-in user's id. | `user` |
| `orders` | `Order.ts` | Order with item **snapshots**, totals, a copy of the shipping address, status, payment status and status history. | unique `orderNumber`; `user + createdAt`; `status + createdAt` |
| `payments` | `Payment.ts` | One row per payment attempt: provider, gateway reference, amount, status. **No card data.** | `order`; unique `provider + providerRef` |
| `inventoryhistories` | `InventoryHistory.ts` | Audit trail: product, SKU, change, stock after, reason, order, actor, time. Rows are only added, never edited. | `product + createdAt`; `sku + createdAt` |
| `inquiries` | `Inquiry.ts` | Contact, service and product questions with status, assignee and staff notes. | `status + createdAt` |
| `counters` | `Counter.ts` | Sequence numbers for readable order numbers (`PC-10001`). | `_id` |

Later, not built yet: `reviews` (only from real buyers, replaces the old demo ratings), `bookings` (vet, grooming and boarding services) and `settings` (delivery fees by district, free delivery threshold).

## Rules

**Money.** All amounts are whole numbers in cents, in LKR. Rs 2,699.00 is stored as `269900`. Models reject decimals. Use `formatLKR()` and `rupeesToCents()` from `src/lib/money.ts`; never do price math with values like `26.99`.

**The server decides prices and stock.** The browser only sends `{ sku, quantity }`. At checkout the server reads current prices from the product, works out totals and checks stock. The price in the browser cart is for display only.

**Orders keep a snapshot.** Each order item stores the product id plus the SKU, name, pack size label, image, unit price, quantity and line total at the time of purchase. The shipping address is copied in too. Renaming or repricing a product, or editing a saved address, never changes past orders.

**Stock can't go below zero.** Stock only changes through `src/server/services/inventory.ts`:

- `applyStockChange()` removes stock with a single conditional update (`variants.stock >= quantity`), so two customers can't both buy the last pack. Every change writes an `InventoryHistory` row with a reason and actor.
- `reserveStock()` takes stock for all lines of an order in **one transaction**. If any line is short, nothing is taken and it throws `OUT_OF_STOCK` (409).
- `releaseStock()` puts stock back when an order is cancelled.

Tested: 5 buyers at the same time for 3 packs gave 3 successes, 2 `OUT_OF_STOCK`, stock 0 and 3 history rows. A mixed order with one sold-out item took nothing.

**No hard deletes for products.** Products use `status`: `draft`, `active` or `archived`. Once a product has been ordered it gets archived, not deleted. The shop only shows `active` products and active variants.

**Deleting other data.** Carts can be cleared. Addresses can be deleted (orders keep their own copy). Orders, payments and inventory history are never deleted.

**Users.** Better Auth stores users in its own `user` collection. Other collections store the user id as an ObjectId without a mongoose `ref`.

## Seed data

`npm run seed` loads the sample categories and products from `scripts/data/products.ts`. It's for development only and refuses to run when `NODE_ENV=production`. It matches records by slug, so running it again updates instead of duplicating, but it resets stock for the seeded pack sizes. It also syncs the indexes for every model.
