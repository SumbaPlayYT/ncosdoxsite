import type { Metadata } from "next";
import ProductView, { productMetadata, productStaticParams } from "@/views/ProductView";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return productStaticParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return productMetadata("ru", id);
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  return <ProductView lang="ru" id={id} />;
}
