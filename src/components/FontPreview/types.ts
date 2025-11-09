export interface Price {
  formatedPrice: string;
  amount: number;
  currency: string;
}

export interface Foundry {
  id: string;
  name: string;
  totalFamilies: number;
}

export interface AlphabetImage {
  svg: string;
  width: number;
  height: number;
}

export interface PangramImage {
  svg: string;
  width: number;
  height: number;
}

export interface Images {
  alphabet: AlphabetImage;
  pangram: PangramImage;
}

export interface FontDetails {
  idFont: number;
  url: string;
  price: Price;
  idFamily: string;
  name: string;
  totalFonts: number;
  foundry: Foundry;
  images: Images;
}

export type FontPreviewProps = {
  fontDetails: FontDetails;
  className?: string;
};