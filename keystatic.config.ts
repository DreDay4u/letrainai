import { config, fields, collection } from '@keystatic/core';

// Keystatic LOCAL mode (locked decision: GitHub mode deferred to a later
// session with Andre). Schemas ported 1:1 from legacy-next/keystatic.config.tsx
// so the editor sees the same fields, including the isIllustrative checkbox.
export default config({
  storage: { kind: 'local' },
  collections: {
    services: collection({
      label: 'Services',
      slugField: 'name',
      path: 'src/content/services/*',
      format: { contentField: 'content' },
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        summary: fields.text({ label: 'One-line summary' }),
        order: fields.integer({ label: 'Order (1 is shown largest)', defaultValue: 99 }),
        art: fields.select({
          label: 'Artwork',
          options: [
            { label: 'Reply bubble', value: 'reply' },
            { label: 'Stars', value: 'review' },
            { label: 'Return arrow', value: 'return' },
          ],
          defaultValue: 'reply',
        }),
        problem: fields.text({ label: 'Problem', multiline: true }),
        outcome: fields.text({ label: 'Outcome', multiline: true }),
        demo: fields.text({ label: '30-second demo', multiline: true }),
        includes: fields.array(fields.text({ label: 'Item' }), { label: "What's included", itemLabel: (p) => p.value }),
        youDo: fields.array(fields.text({ label: 'Item' }), { label: 'What the customer does', itemLabel: (p) => p.value }),
        limits: fields.array(fields.text({ label: 'Item' }), { label: 'Limits', itemLabel: (p) => p.value }),
        faqs: fields.array(
          fields.object({ q: fields.text({ label: 'Question' }), a: fields.text({ label: 'Answer', multiline: true }) }),
          { label: 'Questions', itemLabel: (p) => p.fields.q.value },
        ),
        price: fields.text({ label: 'Price (leave empty until decided)' }),
        draft: fields.checkbox({ label: 'Draft (hidden from the site)', defaultValue: false }),
        content: fields.mdx({ label: 'Extra notes', extension: 'md' }),
      },
    }),
    posts: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({ label: 'Description' }),
        publishedAt: fields.date({ label: 'Published at' }),
        coverImage: fields.image({ label: 'Cover image', directory: 'public/images/blog' }),
        // fields.mdx (0.6.8): MDX editor; document features come via options,
        // not the legacy document({formatting,dividers,links}) props.
        content: fields.mdx({ label: 'Content' }),
      },
    }),
    caseStudies: collection({
      label: 'Case Studies',
      slugField: 'title',
      path: 'src/content/case-studies/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        industry: fields.text({ label: 'Industry' }),
        companySize: fields.text({ label: 'Company Size' }),
        challenge: fields.text({ label: 'Challenge' }),
        result: fields.text({ label: 'Result' }),
        isIllustrative: fields.checkbox({ label: 'Mark as Illustrative (not a real client)', defaultValue: true }),
        content: fields.mdx({ label: 'Content' }),
      },
    }),
  },
});
