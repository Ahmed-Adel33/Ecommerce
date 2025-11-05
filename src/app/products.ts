export interface product {
  sold: null | number;
  images: string[];
  subcategory: Subcategory[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  imageCover: string;
  category: Category;
  brand: Category;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  id: string;
  priceAfterDiscount?: number;
  availableColors?: any[];
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}




export interface CartDetails {
  status: string;
  numOfCartItems: number;
  cartId: string;
  data: Cart;
}

export interface Cart {
  _id: string;
  cartOwner: string;
  products: cartProduct[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  totalCartPrice: number;
}

export interface cartProduct {
  count: number;
  _id: string;
  product: Product;
  price: number;
}

export interface Product {
  subcategory: cartSubcategory[];
  _id: string;
  title: string;
  quantity: number;
  imageCover: string;
  category: Category;
  brand: cartCategory;
  ratingsAverage: number;
  id: string;
}

export interface cartCategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface cartSubcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}