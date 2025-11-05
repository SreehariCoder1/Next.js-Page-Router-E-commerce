import { useRouter } from 'next/router';
import ProductDetail from '../../src/components/productDetail/ProductDetail';

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const handleNotFound = () => {
    router.push('/404');
  };

  return (
    <ProductDetail id={id} onNotFound={handleNotFound} />
  );
}