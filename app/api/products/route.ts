import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const products = await prisma.product.findMany({
    include: {
      inventories: {
        include: {
          warehouse: true,
        },
      },
    },
  });

  const formatted = products.map((product) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.inventories.map((inv) => ({
      warehouseId: inv.warehouse.id,
      warehouseName: inv.warehouse.name,
      availableStock: inv.totalStock - inv.reservedStock,
    })),
  }));

  return NextResponse.json(formatted);
}