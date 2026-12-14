---
name: new-post
description: Create a new blog post on this site. Use when the user asks to write, add or publish a post.
---

# New post

1. Create `src/content/posts/<slug>.md`. The slug is lowercase kebab-case and becomes the URL `/posts/<slug>/`.
2. Start the file with this frontmatter (schema: `src/content.config.ts`):

   ```markdown
   ---
   title: "Post title"            # required
   date: YYYY-MM-DD               # required, publish date
   description: "One sentence."   # optional, used for previews and SEO
   draft: false                   # optional; true hides it from the build
   ---
   ```

3. Write the body in Markdown. Use `##` for sections (the page already renders `title` as `#`).
4. Images go in `public/images/posts/<slug>/` and are linked as `![Alt text](/images/posts/<slug>/file.jpg)`. Always add alt text.
5. Write in English.
6. Run `npm run check` and `npm run build`; both must pass. The post appears on `/posts/` and in "Latest posts" on the home page.
