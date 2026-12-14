// The QR code and sticker always open the review screen directly, whatever the business's main-link mode is.
export function reviewLink(base, b) {
  return b.mode && b.mode !== 'review' ? base + '/' + b.slug + '/review' : base + '/' + b.slug;
}
