export const DEMO_DEF = 'AI review demo :- {review_link}\n\nDigital card + AI review demo :- {card_link}\n\nCatalog demo :- {catalog_link}';
export function fillTemplate(t, v) {
  return String(t).split('{business_name}').join(v.name).split('{review_link}').join(v.review).split('{card_link}').join(v.card).split('{catalog_link}').join(v.catalog);
}
