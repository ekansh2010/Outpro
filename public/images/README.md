# Image assets

Drop production imagery here, organized by section:

```
/images/hero/
/images/team/
/images/portfolio/
/images/testimonials/
```

Recommended formats: `.webp` for photography, `.svg` for icons/illustrations.
Keep hero and portfolio images under 200KB after compression to protect the
< 2.5s load time target in the project brief — run new assets through the
CDN/image pipeline (Cloudflare Images or `next/image` optimization) before
committing.
