# Build Fix Notes

## Next.js 15.1.3 `next/font` compatibility

Fixed `app/layout.tsx` so Google font weights use explicit supported values instead of range strings.

- Lora: `400`, `500`, `600`, `700`
- Cormorant Garamond: `500`, `600`, `700`
- `display: "swap"`, preload, CSS variables, and typography remain unchanged.

This resolves the development/build error:
`Unknown weight '500 700' for font 'Cormorant Garamond'.`
