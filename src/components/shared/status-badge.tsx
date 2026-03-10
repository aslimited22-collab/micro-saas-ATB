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
  const getVariant = () => {
    if (type === 'lead') {
      const leadStatus = status as LeadStatus;
      if ([LEAD_STATUS.NEW_LEAD, LEAD_STATUS.CONTACTED].includes(leadStatus)) return 'secondary';
      if ([LEAD_STATUS.AWAITING_PAYMENT].includes(leadStatus)) return 'outline';
      if ([LEAD_STATUS.PAID, LEAD_STATUS.DELIVERED, LEAD_STATUS.SUBSCRIPTION_ACTIVE, LEAD_STATUS.VIP].includes(leadStatus)) return 'default';
      return 'destructive';
    }
    
    if (type === 'order') {
      const orderStatus = status as OrderStatus;
      if ([ORDER_STATUS.PENDING, ORDER_STATUS.AWAITING_PAYMENT].includes(orderStatus)) return 'outline';
      if ([ORDER_STATUS.PAID, ORDER_STATUS.IN_PROGRESS].includes(orderStatus)) return 'secondary';
      if ([ORDER_STATUS.DELIVERED].includes(orderStatus)) return 'default';
      return 'destructive';
    }
    
    if (type === 'subscription') {
      const subStatus = status as SubscriptionStatus;
      if ([SUBSCRIPTION_STATUS.ACTIVE].includes(subStatus)) return 'default';
      if ([SUBSCRIPTION_STATUS.PAUSED].includes(subStatus)) return 'outline';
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
