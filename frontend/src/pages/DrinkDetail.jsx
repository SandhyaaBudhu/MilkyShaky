export default function DrinkDetail({ drink }) {
  return (
    <div className="p-4 mb-3 bg-pink-50 border border-pink-200 rounded-xl">
      <h2 className="font-bold text-pink-700">{drink.flavour} Drink</h2>
      <p><strong>Topping:</strong> {drink.topping}</p>
      <p><strong>Consistency:</strong> {drink.consistency}</p>
      <p><strong>Price:</strong> {drink.price}</p>
    </div>
  );
}
