import { discountPercent, formatNumber, type Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function DiscountBadge({ product, className }: { product: Product; className?: string }) {
  const percent = discountPercent(product);
  if (!percent) return null;
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center rounded-full bg-brand px-2 text-[11px] font-bold text-white",
        className
      )}
    >
      ٪{formatNumber(percent)}
    </span>
  );
}

export function Price({
  product,
  size = "md",
}: {
  product: Product;
  size?: "md" | "lg";
}) {
  if (product.stock <= 0) {
    return <span className="text-sm font-medium text-zinc-400">ناموجود</span>;
  }

  return (
    <div className="flex flex-col items-end gap-0.5">
      {product.compareAt ? (
        <div className="flex items-center gap-1.5">
          <s className="text-xs text-zinc-400">{formatNumber(product.compareAt)}</s>
          <DiscountBadge product={product} />
        </div>
      ) : null}
      <span
        className={cn(
          "font-bold text-zinc-900",
          size === "lg" ? "text-2xl" : "text-[15px]"
        )}
      >
        {formatNumber(product.price)}
        <span className={cn("ms-1 font-normal text-zinc-500", size === "lg" ? "text-sm" : "text-[11px]")}>
          تومان
        </span>
      </span>
    </div>
  );
}
