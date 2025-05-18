import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  stock: number;
};

type ProductState = {
  products: Product[];
};

const initialState: ProductState = {
  products: [],
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<Product[]>) {
      state.products = action.payload;
    },
    updateStock(state, action: PayloadAction<{ id: string; amount: number }>) {
      const product = state.products.find((p) => p.id === action.payload.id);
      if (product) {
        product.stock = Math.max(product.stock - action.payload.amount, 0);
      }
    },
  },
});

export const { setProducts, updateStock } = productSlice.actions;
export default productSlice.reducer;
