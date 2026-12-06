# Website editor — owner guide

The public website stays on GitHub Pages. Firebase stores a small set of public
website settings alongside (but separate from) private bookings. There is no
new paid upload service. Images are managed using direct HTTPS image links.
Firebase's existing free-plan quotas still apply.

## One-time activation (required before Save draft / Publish works)

1. Open `firestore.rules` from the **latest main branch** of this repository.
2. In Firebase Console → **Firestore Database → Rules**, replace the editor
   contents with that file.
3. Replace `ADMIN_EMAIL_HERE` with the **same lowercase Google admin email** you
   already use. Keep the quotation marks. Do not change the admin account.
4. Click **Publish**. Never switch to public/test-mode rules.
5. Refresh the website and sign in with Google using that verified owner email.
6. Open **Admin → Edit website**, or `/admin/content/`.

Publishing this file does **not** delete existing bookings or accounts. The new
`siteContent` rules allow the public to read only the published marketing
content; drafts, backups and content writes are owner-only. Booking access
remains owner/customer scoped as before. Website content must not contain
passwords, service-account keys, customer phone numbers or other private data.

If the editor says permission denied, check the published rules and owner
email. Do not weaken the booking rules to fix content permissions.

## Everyday editing

1. Select a tab in the website editor.
2. Expand the record you want to change and edit the fields.
3. Click **Save draft**. This does not change the public website.
4. Click **Preview draft** (opens a new tab). Review your saved draft on mobile
   and desktop. Unsaved fields are not included in this preview.
5. Back in the editor, click **Publish website** and confirm.
6. Visitors receive published content through Firebase without a GitHub rebuild.

Only an authenticated admin can see the draft preview. A visitor opening a
preview link still sees public content. Refreshing/navigating directly to a
new preview page without the preview query may show published content; start
from the editor's Preview draft link when reviewing a draft.

If you edit the site in two browser tabs, saving stale content is rejected.
Export a backup of unsaved edits, refresh, then decide which version to keep.

## What each tab controls

- **Homepage:** show/hide/reorder the existing homepage sections; edit the
  larger work gallery's photos, labels and category links. The removed
  eight-service heading/icon/photo-card section is not included.
- **Business & menu:** name, contact details, social links, address, opening
  hours, menu labels/links and an optional replacement logo image. Keep the
  phone, displayed phone, international phone and WhatsApp numbers consistent.
- **Services:** names, starting prices, colours, descriptions, photos,
  inclusions, FAQs and detailed content on the existing service routes.
- **Prices & booking:** add-on prices, base event estimates, décor-level
  multipliers, package cards, themes, cities, date/time form options and budgets.
- **Grand Entries:** entry headings, photos, descriptions, features and business
  statistics. **Entry prices are edited once in Prices & booking → Add-ons**
  and automatically used by entry cards and estimates.
- **Other content:** gallery items, event/occasion cards, process steps, FAQs,
  business benefits, public portfolio event stories and showcase testimonials.
  These are not the private bookings collection.
- **Headings & text:** search by the existing phrase or source page and edit
  shared headings, buttons and marketing text. Use the record editor for
  structured card data. The same shared phrase changes wherever it is used.
- **Images & banners:** replace an image throughout the site. Resized versions
  of the same remote photo are replaced too. For a single placement, edit the
  relevant service/gallery record instead. Leave a replacement empty to keep
  its default. The main, bottom and other character placements all use the new
  transparent portrait by default.
- **Design:** primary/accent/background colours, card roundness, original/soft/
  outlined card presets and none/dots/paper card textures. Layouts stay bounded
  for responsive mobile use. These are not arbitrary CSS/JavaScript fields.

### How image links work

Use a direct `https://…/photo.webp`, `.jpg` or `.png` link that opens the image,
not a Google Images result or a private Drive/share page. The server must permit
public viewing / embedding. Use only images you own or have permission to use.
An external host can remove or block an image later; the editor shows a preview
so you can check a link first. The editor does not upload image files to
Firestore, and rejects base64/data URLs. You can keep the supplied local images
without any external account.

### Price behaviour

Service starting prices, add-on prices, event-type bases and level multipliers
are shared with the calculator, booking form and **new** booking saves.
Existing bookings keep the estimate saved when they were submitted.

Package prices are advertised starting prices, not fixed checkout totals.
Selecting a package fills in the event, service and add-on choices; the
customized estimate is calculated from those choices, guests and venue. Changing
a package's advertised price does not replace that custom estimate formula.
Final availability and prices are still confirmed by the business.

## Backup and undo

- **Export backup** downloads public website content as JSON (not bookings).
- **Import content backup** loads that JSON into this editor only. Review and
  Publish to make it live.
- **Load previous published version** loads the preceding version for review.
  It does not overwrite live content until you click Publish.
- Publishing is atomic: the previous version is retained, and the new draft
  and published version are written together.
- Unsaved edits are warned about when leaving the editor. Export a backup
  before making large changes. Never place a private booking export in this
  public-content editor.

## Deliberate safety boundaries

This is a structured editor, **not a drag-and-drop page builder**. It edits
existing content and supported visual settings. Authentication, database rules,
booking ownership, validation, estimator logic, page addresses and new layout
components remain code-controlled. Existing system IDs/slugs are locked so old
booking references and static page links cannot be broken by a text edit.
Existing object/card records can be edited; new page/card types and changing
record structure require a code release. Text/image lists such as inclusions
can be extended or shortened.

Search-engine metadata, sitemap addresses and social-preview metadata are built
into the static export. Visible browser content updates live, but editing it
is not a replacement for an SEO metadata update/rebuild. Dynamic Firebase edits
may not be indexed the same way as the initial static HTML.

## Technical notes / verification

- `siteContent/published`: one public document read/listener per provider;
  authentication transitions can reattach the listener. No public collection
  scan. Defaults remain available when Firebase is unconfigured, content has
  not yet been published, or the new rules are not yet installed.
- `siteContent/draft`, `siteContent/previous`: owner-only. No customer details.
- Schema version 1; content validated on import, publication and public load.
  Document content is limited to 750,000 JSON bytes (below Firestore's document
  limit). HTTPS image links, bounded fields, safe presets and stable IDs are
  validated. React escapes edited strings; no HTML/script execution fields.
- A frontend admin check is only a convenience. **Firestore rules are the
  actual security boundary**, requiring the verified owner email.
- `npm test`: validation, URL safety, rendering with content overrides, section
  ordering, image substitution, detailed service/event content, linked pricing
  and saved booking estimates. `npm run lint`, `npm run typecheck`, and static
  builds are also required.
- Automated local tests do not replace checking Firebase permissions in your
  actual project. After installing rules: verify a draft is invisible to a
  signed-out visitor; publishing updates it; a customer cannot save content;
  customer booking privacy and admin status changes still work.
