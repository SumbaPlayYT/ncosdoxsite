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
  return productMetadata("kk", id);
}

export default async function ProductPageKk({ params }: PageProps) {
  const { id } = await params;
  return <ProductView lang="kk" id={id} />;
}
