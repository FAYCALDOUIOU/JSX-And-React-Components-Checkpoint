import product from "../product";

export default function Price() {
  return <p className="mb-2 text-success fw-bold">${product.price}</p>;
}
