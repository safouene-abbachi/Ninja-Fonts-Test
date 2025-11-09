export type FontFamily = {
  idFont: number;
  url: string;
  idRegularFont?: number;
  vendorId?: string;
  price?: {
    formatedPrice: string;
    amount: number;
    currency: string;
  } | null;
  idFamily: string;
  name: string;
  totalFonts: number;
  foundry: {
    id: string;
    name: string;
    totalFamilies: number;
  };
  images: {
    alphabet: {
      svg: string;
      width: number;
      height: number;
    };
  };
};

export interface FontListProps {
  fonts: FontFamily[];
}