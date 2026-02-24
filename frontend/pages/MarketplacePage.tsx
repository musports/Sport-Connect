import { ShoppingBag } from "lucide-react";

export function MarketplacePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-400">Marketplace</h1>
        <p className="text-gray-500">
          Buy and sell sports equipment with fellow athletes
        </p>
      </div>

      <div className="flex flex-col items-center justify-center py-24 bg-gray-100 rounded-lg">
        <ShoppingBag className="h-24 w-24 text-gray-400 mb-6" />
        <h2 className="text-2xl font-semibold text-gray-600 mb-2">Coming Soon</h2>
        <p className="text-gray-500 text-center max-w-md">
          The marketplace feature is currently under development. Check back soon to buy and sell sports equipment!
        </p>
      </div>
    </div>
  );
}
