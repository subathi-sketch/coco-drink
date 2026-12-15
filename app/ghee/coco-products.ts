export const options = [
  { volume: 250, price: 60, description: "Our smallest bottle, sized for a quick drink on the go." },
  { volume: 500, price: 110, description: "The mid-size bottle for lunch or a longer outing." },
  { volume: 1000, price: 199, description: "The largest bottle, with enough to pour and share." },
];

export const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
