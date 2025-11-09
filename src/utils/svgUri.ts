export const svgDataUri = (svgContent: string): string => {
  return `data:image/svg+xml;base64,${btoa(svgContent)}`;
}