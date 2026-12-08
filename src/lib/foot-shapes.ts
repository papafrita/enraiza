// Trazos SVG compartidos por las ilustraciones de pie (vista superior, pie derecho, viewBox ~200x300).

export interface Toe {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  r: number;
}

export const naturalToes: Toe[] = [
  { cx: 70, cy: 62, rx: 17, ry: 23, r: -6 },
  { cx: 98, cy: 47, rx: 10.5, ry: 15, r: 2 },
  { cx: 121, cy: 51, rx: 9.5, ry: 13.5, r: 9 },
  { cx: 140, cy: 61, rx: 8.5, ry: 12, r: 16 },
  { cx: 156, cy: 77, rx: 7.5, ry: 10, r: 26 },
];
export const squeezedToes: Toe[] = [
  { cx: 86, cy: 56, rx: 15, ry: 22, r: 18 },
  { cx: 105, cy: 43, rx: 9.5, ry: 14, r: 4 },
  { cx: 119, cy: 51, rx: 8.5, ry: 12.5, r: -8 },
  { cx: 131, cy: 62, rx: 7.5, ry: 11, r: -17 },
  { cx: 141, cy: 76, rx: 6.5, ry: 9, r: -28 },
];

export const naturalBody =
  'M100 292C70 292 62 268 63 240C64 212 72 196 68 170C64 146 50 130 50 104C50 84 64 76 82 78L150 82C166 84 172 96 168 112C164 140 150 170 146 205C142 240 140 262 134 278C128 290 116 292 100 292Z';
export const squeezedBody =
  'M100 292C70 292 62 268 63 240C64 212 72 196 68 170C66 152 56 140 52 120C49 104 56 88 72 82L138 84C150 86 156 96 154 110C150 140 150 170 146 205C142 240 140 262 134 278C128 290 116 292 100 292Z';

export const pointedShoe =
  'M100 298C64 298 55 270 57 240C59 210 64 196 60 170C56 146 46 126 50 98C54 66 74 34 94 22C104 16 118 16 126 22C146 36 160 66 164 98C168 130 156 170 152 205C148 240 146 266 140 282C132 296 116 298 100 298Z';
export const wideShoe =
  'M100 298C64 298 56 270 57 240C58 210 66 194 62 170C58 146 40 128 40 100C40 58 50 28 76 26C102 24 130 26 150 40C170 54 178 80 178 106C178 140 158 170 154 205C150 240 148 266 142 282C134 296 118 298 100 298Z';

// Vista lateral: perfil apoyado en y=99 (talón a la izquierda); la pierna llega a y=-40 y se desvanece con una máscara.
export const profile =
  'M44 97C30 97 22 88 23 74C24 62 34 52 38 36L40-40L80-40L80 14C80 34 92 46 110 56C134 68 168 78 196 84C212 87 224 90 224 96C224 99 218 99 210 99C190 99 170 98 156 96C130 92 100 88 78 92C62 95 54 97 44 97Z';
export const upper = 'M20 99C14 80 18 60 30 50C50 54 80 54 102 52C130 62 168 74 198 80C220 84 234 90 234 99Z';
export const flatSole = 'M20 99H230Q236 99 236 102.5Q236 106 230 106H20Q14 106 14 102.5Q14 99 20 99Z';
export const pointedUpper =
  'M20 99C14 80 18 60 30 50C50 54 80 54 102 52C130 62 168 74 198 80C222 85 234 88 240 93L214 99Z';
export const springSole = 'M22 99H214C226 99 236 98 240 93C244 101 230 107 214 107H22Q15 107 15 103Q15 99 22 99Z';
export const heelBlock = 'M30 72L69 79L63 107H38Z';
// Inclinación del pie sobre el taco, pivotando en la punta.
export const heelTilt = 'rotate(10 214 99)';

export const toeTransform = (t: Toe) => `rotate(${t.r} ${t.cx} ${t.cy})`;
