import { ProductItem } from "@/interface/product";

const getProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  return data;
};

const getProductsDetail = async (id: string) => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  const data = await response.json();
  return data;
};

const addProduct = async (productData: any) => {
  try {
    const res = await fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          mutation AddProduct($data: CreateProductDto!) {
            addProduct(data: $data) {
              id
              title
              price
              description
              images
              category {
                id
                name
              }
            }
          }
        `,
        variables: {
          data: productData,
        },
      }),
    });

    const json = await res.json();

    return json?.data?.addProduct ?? null;
  } catch (err) {
    console.log(err);
    return null;
  }
};

const deletProduct = async (id: string) => {
  const response = await fetch("https://fakestoreapi.com/products/${id}", {
    method: "DELETE",
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
};

const updateProduct = async (id: number, product: any) => {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    return await res.json();
  } catch (err) {
    console.log(err);
    return null;
  }
};

export {
  getProducts,
  getProductsDetail,
  addProduct,
  deletProduct,
  updateProduct,
};
