/**
 * Helper to get clean direct thumbnail/image URLs from Google Drive IDs
 */
export function getDriveImageUrl(fileId: string, width = 1000): string {
  if (!fileId) return '';
  return `https://lh3.googleusercontent.com/d/${fileId}`;
}

export const PRODUCT_DRIVE_IMAGES: Record<string, string> = {
  // Joyería y Turmalina
  'collar-turmalina-38': '1wdDMN4XlpJN2sGED96RH7ZT0kaTr8E6v',
  'collar-turmalina-39': '1uSwUjCcNSCyMHAz0x5mvdNlexv_bB-qf',
  'collar-turmalina-41': '1m-oJwyYh2s_UYxHSSSg4NFK2AzddhMtw',
  'collar-turmalina-42': '1AdAnRMxKqvJVNSnS0EkCoz4c6m1VcK99',
  'collar-turmalina-37': '1CZ53tY_uYxJjb8Pw6nbCF5YGqIWQgPq3',
  'pulsera-turmalina-34': '1pd6CAgYuRKp6xDSPcJEoHyCbHnGJOMV7',
  'pulsera-turmalina-33': '1Gmvn2ELPTl3Kwwf4I0E1isvjMEu_Co3o',
  'pulseras-turmalina': '1WxbDGgZ24YVUPpLXNIesw3sLbRV666KV',
  'colgante-piedra-energetica': '1HAB5j8wJlW3qAg2p99Ukhkxwl4yJtonJ',
  
  // Protectores articulares y bienestar
  'protector-rodilla': '1mmdH5ouNcl7Oy4qwA-xmez1Fy6whE66g',
  'protector-rodilla-2': '1u5cYYuK1H7Veb-fGVPsekXzbDIvExJLv',
  'protector-rodilla-piedras': '1iMY7Z8V6G72SF3e4IjL0d9Ge-D0dPEoJ',
  'protector-cintura': '1PwJi9q9lCwzCFFh_EF590VwNkxOboDgi',
  'protector-cintura-2': '1r3aUhi5333obLfnW20I8_VQGch-joevd',
  'protector-cuello': '1bhhZCig3sZYn_9qdLUHO0NXW8QN-M5VD',
  'protector-cuello-2': '1gtwL3ulyWc8iWeu_0H0NAei-JZxQOk1T',
  'plantillas-turmalina': '1nhF-NyKBXeXUxqOOaZPE9-XWpqs5C9y_',
  'plantillas-turmalina-2': '1YEQ5pfuudlaMJjjvow20fN6wrtNgUi6E',
  'termo-turmalina': '18UGgBcYt4YgxAqspXR-VljEwsUD3j6_H',
  'termo-turmalina-2': '1l7wJQ4JAWdbXk_w6ja4MwHZlDaYU7kzs',
  'vaso-termico': '1LwTIe6Qc6lilWXTPdhk_9MVfVkgujnlW',
  'almohada-turmalina': '1fpUgxErX0MQhzbjJ2u2U-wdeZYXpJmhr',
  'hervidor-electrico': '1-vuN0OfqCUQQO3TubNXP6YCOqGLvrBA6',

  // Cuidado Personal y Femenino
  'toalla-sanitaria-dia': '1xQZJzQQGP7Xf1HdcIZsbaoHMEdgteXm8',
  'toalla-sanitaria-noche': '1vmPomxc2GqLY-TlcYHaZhsg9TVo_2t9T',
  'protectores-intimos': '1BG5WNt0-W9QqvtKGE8P6EvwicZbAlcGA',
  'pasta-dental-negra': '1a4DGuy5n0IxYv3Qz6d5GbuCqfvVDrQaq',
  'pasta-dental-blanca': '18Hc8CNusf3omof2f8XG0LwbWcMVE4Hz5',
  'pasta-dental-probioticos': '1TGMwLpJczROw8WB3T2SVdCiELpEni6QB',
  'pen-gel-hgw': '1erQ4yMHlxpIgMwmp5cHUmQM3nbKgxaEp',
  'press-on-nails': '1bF3G97NO_XRwR41uWi26lMvNq5qTz3hh',

  // Alimentos, Bebidas y Candys
  'blueberry-candy': '1eTFs4b9a7wEIsAkODOfnbDNoVFtQctAD',
  'herbal-fresh-candy': '1og_3IQNAgPXBsql5AO_ImYNRqoAblMkV',
  'biolacti-candy': '1rwI9Shy4hp1oHAAHsmcGYrdgkKsC41MS',
  'gestifruit-candy': '1kNbj0DzhZj2xecPgte9lgONmTbd2q9Kd',
  'coffee-candy': '11s3bTucHLGU1SnORVRSj62KWk4_9q5UH',
  'ganubi-candy': '1HQHBV5uwqiP9c9Vm4zCsdZoPymiy5q09',
  'moruva-candy': '1gbrmhS136n1Pej_K26zLQalBM_dDS_4V',
  'peptipro-candy': '1gHxY-UX5puIPcxK6R135h2MX3bEBGska',

  // Cafés y Tés
  'cafe-arandanos': '1BL58MS4C_t1yzzh-iFoKB8VUhlIQLrcY',
  'cafe-ganoderma': '10OxyVm5niPw-3OqGfmLEDjcxxKNHtuww',
  'cafe-cordyceps': '1XxOvaE4NGKKMyGTzrgdfZJgGfeOk3xae',
  'cafe-ashwagandha': '1_qaxS2jw74lFbjMHsOmhkxmhFW2koh0V',
  'cafe-te-negro': '1YHCsgPxdILXLPyzlU2_-9tFWfh98MhVZ',
  'cafe-trebol': '1Ko69VZDes855GTD4ROi8MQC8O6NwzyPH',
  'te-quemador-grasa': '11PunA1eraGhCqxkz4m4zwgTohgLhfj8b',
  'fresh-drink-chang-jing': '1UFx0FZ6Inbru3b_gGpBgiIeNzxV8vu0C',
  'mermelada-arandanos': '1_5DlGwk1pxeaVa0aBnv_hdN7gRNcsLSB',
  'colageno-hidrolizado': '1YO8lm6tWUdNmeZkFXrOfVCKu5YVG9_xI',
  'proteina-soya': '1gC9WMwtRCjx3L0XKn1UuNGYY3QCLURZg',
  'choco-blue': '1bz46PTKOarDxdQbT9un0bz5nP7NK5CTy',
  'choco-gano': '1U9wWgRhWaGPs27VaNXD00SILOIs2RoT-',
  'vino-arandanos': '1XdBwlYSMfgEZe6jlzc2xh0tHCM1TSVxA',
  'spirulina-plus': '1SADmRbxl3z9_CEBgDHuLc2O7nQR79rJR',
  'jugo-arandanos': '1soRruTg-3cQ5NccJZrza5fzfM4Hrl9gA',
  'lactiberry': '1LPWR1rp6l6bNZfF6dVqn59hoUp4IO7vB',
};

export const CERTIFICATION_DRIVE_IMAGES: Record<string, string> = {
  fda: '1Y-558vlkBvhzP8Q9EVeXUtdlxI7I2lor',
  haccp: '19rx-TaTo4rXEhq7zTQAs0P4DzjJKx90m',
  iso9001: '1P6ofoRj1qRSl5_4DnIMipaa44OzC8Nba',
  gmp: '1Da2Y3oO8DbsgyNcvrufuQcHjZZkvAF6g',
  halal: '1WkdhJL2x4hsIKErhU9wjPx6Lg0G0O7uf',
  halalComite: '1TBsykAJxzWlqK3w7UEe_JbLGMFcAm-hX',
  globalGap: '1ODgx9Uq3uoJ0QeaygMJLjsWjBfRuX5gn',
  bpa: '1tuhdZgWFbIPd5sEA6JVC2djVP38b45Vw',
};

/**
 * Returns the best image URL for a product slug, checking drive images first
 */
export function getProductImageUrl(slug: string, fallbackUrl?: string): string {
  const driveId = PRODUCT_DRIVE_IMAGES[slug];
  if (driveId) {
    return getDriveImageUrl(driveId);
  }
  return fallbackUrl || '';
}

