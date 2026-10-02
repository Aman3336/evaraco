import logo from '@/assets/evara-logo.png';
import symbol from '@/assets/evara-symbol.png';

export default function BrandLogo({ symbolOnly = false, light = false, className = '' }: { symbolOnly?: boolean; light?: boolean; className?: string }) {
  return <img src={symbolOnly ? symbol : logo} alt="Evara" width={symbolOnly ? 600 : 895} height={symbolOnly ? 600 : 830} className={`brand-logo ${light ? 'brand-logo--light' : ''} ${className}`} />;
}
