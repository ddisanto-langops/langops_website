import { apiRequest } from "@/app/lib/langops-api";
import { ViewOnlyModal } from "@/app/ui/components/modals/view-only-modal";
import { LangOpsProduct } from "@/app/lib/types";
import { EditModal } from "@/app/ui/components/modals/edit-modal";
import { getProduct } from "@/app/lib/server-actions";

interface ModalDetailsProps {
  params: Promise<{ id: string }>;
}

export async function ModalWrapper({ params }: ModalDetailsProps) {
  const { id } = await params;
  
  const product: LangOpsProduct | null = await getProduct(id);

  if (!product) return
  
  const status = product.productStatus || "default-view";

  if (status === 'archived' || status === 'published' || status === 'deleted') {
    return (
      <EditModal key={`edit-${id}`} product={product} />
    )
  } else {
    return (
      <ViewOnlyModal key={`view-${id}`} product={product}/>
    )
    
  }
}
