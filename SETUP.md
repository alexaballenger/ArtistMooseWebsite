# Artist Moose Shopify theme: setup guide

This theme is Shopify's Dawn with an Artist Moose layer on top. Every page is built from
sections you can edit in **Online Store > Themes > Customize**. Files that start with `am-`
are the Artist Moose parts.

## 1. Connect the theme
1. Shopify admin > **Online Store > Themes > Add theme > Connect from GitHub**.
2. Sign in to GitHub, pick `alexaballenger/ArtistMooseWebsite` and the branch.
3. The theme arrives unpublished. Use **Customize** to preview and edit. Edits you make in the
   editor are committed back to the branch automatically.

## 2. Upload the brand pieces (Customize)
- **Header**: Moose-moth logo, "Get Airplein" button link.
- **Sign-off footer**: Moose-moth logo, LinkedIn link.
- **Theme settings > Social media**: Instagram and TikTok links (used in the menu and footer).
- **airplein sections**: app icon, the map screenshot, the flying borb mascot, App Store link
  (leave empty until the app is live and the badge stays hidden).

## 3. Menus (Online Store > Navigation)
- `main-menu`: Shop, Gallery Archive, About, Connect, Journal.
  Give **Gallery Archive** child links (one per collection) to get the dropdown.
- `gallery` (new menu, handle `gallery`): Wildflower Dreams, 2026 Plein Air Collection,
  Studio Archive. These are the chips on gallery pages.

## 4. Pages
- Create a page **About** and choose template `page.about`.
- Create a page **Connect** and choose template `page.connect` (commissions, kits, trade program).
- The "Work with me" form sends to the store's contact email (Settings > Notifications).
  The newsletter form adds customers tagged `newsletter`.

## 5. Paintings and collections
Each painting is a product. Each collection (Wildflower Dreams, 2026 Plein Air, Studio Archive)
is a Shopify collection.
- Collection template: `collection.gallery` for Wildflower Dreams and 2026 Plein Air,
  `collection.archive` for Studio Archive (square tiles).
- Painting shape decides the layout automatically: horizontal paintings sit 2 across,
  vertical ones 3 across. Product tag `layout:half` puts a vertical painting 2 across,
  `layout:full` makes it full width.

### Metafields to create (Settings > Custom data)
Products:
| Name | Namespace and key | Type | Example |
|---|---|---|---|
| Medium | `custom.medium` | Single line text | Oil, canvas on panel |
| Dimensions | `custom.dimensions` | Single line text | 9 × 12″ |
| Badge | `custom.badge` | Single line text | Limited · 1 of 50 |

Collections:
| Name | Namespace and key | Type | Example |
|---|---|---|---|
| Eyebrow | `custom.eyebrow` | Single line text | 2026 Plein Air Collection |
| Details | `custom.details` | Single line text | 16 works · oil, painted on location |
| Lead | `custom.lead` | Single line text | A year in travel captured in oil paint |

The collection's own description becomes the statement text.

Blog posts:
| Name | Namespace and key | Type |
|---|---|---|
| Hero caption | `custom.hero_caption` | Single line text |
| Paintings | `custom.paintings` | Product (list) |

## 6. Journal
Use the blog called **Journal** (Online Store > Blog posts).
- **Excerpt** becomes the italic line under the title.
- Tags written as `category:Plein air` show as the breadcrumb and the small caps line.
  Other tags show as pills.
- The airplein callout is inserted automatically before the 3rd H2 heading (change in Customize).

## 7. Launch checklist
1. Pick a Shopify plan (Settings > Plan).
2. Settings > Domains > **Connect existing domain** > `artistmoose.com`. Shopify shows two
   records to add at GoDaddy: an **A record** for `@` pointing to Shopify's IP and a **CNAME**
   for `www` pointing to `shops.myshopify.com`. In GoDaddy: My Products > artistmoose.com >
   DNS > edit/add those records, remove any conflicting A/CNAME records, then click Verify in
   Shopify. It can take up to 48 hours.
3. Payments, shipping, taxes and policies (Settings).
4. Online Store > Preferences: remove the password page.
5. Publish the theme.
