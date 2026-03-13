import { Badge } from "@/components/ui/badge";
import { 
  LeadStatus, 
  OrderStatus, 
  SubscriptionStatus,
  LEAD_STATUS_LABELS,
  ORDER_STATUS_LABELS,
  SUBSCRIPTION_STATUS_LABELS,
  LEAD_STATUS,
  ORDER_STATUS,
  SUBSCRIPTION_STATUS
} from "@/lib/constants/enums";

interface StatusBadgeProps {
  status: LeadStatus | OrderStatus | SubscriptionStatus;
  type: 'lead' | 'order' | 'subscription';
}

export function StatusBadge({ status, type }: StatusBadgeProps) {
  const getVariant = (): "default" | "secondary" | "destructive" | "outline" => {
    if (type === 'lead') {
      const leadStatus = status as LeadStatus;
      if (leadStatus === LEAD_STATUS.NEW_LEAD || leadStatus === LEAD_STATUS.CONTACTED) return 'secondary';
      if (leadStatus === LEAD_STATUS.AWAITING_PAYMENT) return 'outline';
      if (leadStatus === LEAD_STATUS.PAID || leadStatus === LEAD_STATUS.DELIVERED || 
          leadStatus === LEAD_STATUS.SUBSCRIPTION_ACTIVE || leadStatus === LEAD_STATUS.VIP) return 'default';
      return 'destructive';
    }
    
    if (type === 'order') {
      const orderStatus = status as OrderStatus;
      if (orderStatus === ORDER_STATUS.PENDING || orderStatus === ORDER_STATUS.AWAITING_PAYMENT) return 'outline';
      if (orderStatus === ORDER_STATUS.PAID || orderStatus === ORDER_STATUS.IN_PROGRESS) return 'secondary';
      if (orderStatus === ORDER_STATUS.DELIVERED) return 'default';
      return 'destructive';
    }
    
    if (type === 'subscription') {
      const subStatus = status as SubscriptionStatus;
      if (subStatus === SUBSCRIPTION_STATUS.ACTIVE) return 'default';
      if (subStatus === SUBSCRIPTION_STATUS.PAUSED) return 'outline';
      return 'destructive';
    }
    
    return 'default';
  };

  const getLabel = () => {
    if (type === 'lead') return LEAD_STATUS_LABELS[status as LeadStatus];
    if (type === 'order') return ORDER_STATUS_LABELS[status as OrderStatus];
    if (type === 'subscription') return SUBSCRIPTION_STATUS_LABELS[status as SubscriptionStatus];
    return status;
  };

  return (
    <Badge variant={getVariant()}>
      {getLabel()}
    </Badge>
  );
}
