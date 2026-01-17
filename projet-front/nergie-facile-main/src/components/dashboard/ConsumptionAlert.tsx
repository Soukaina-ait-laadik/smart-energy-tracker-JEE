import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";

interface ConsumptionAlertProps {
  type: "success" | "warning" | "danger";
  title: string;
  message: string;
}

const alertStyles = {
  success: {
    bg: "bg-success/10",
    border: "border-success/30",
    icon: CheckCircle,
    iconColor: "text-success",
  },
  warning: {
    bg: "bg-warning/10",
    border: "border-warning/30",
    icon: Info,
    iconColor: "text-warning",
  },
  danger: {
    bg: "bg-danger/10",
    border: "border-danger/30",
    icon: AlertTriangle,
    iconColor: "text-danger",
  },
};

const ConsumptionAlert = ({ type, title, message }: ConsumptionAlertProps) => {
  const styles = alertStyles[type];
  const Icon = styles.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-start gap-3 p-4 rounded-xl border ${styles.bg} ${styles.border}`}
    >
      <Icon className={`h-5 w-5 mt-0.5 ${styles.iconColor}`} />
      <div>
        <h4 className="font-medium text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground mt-0.5">{message}</p>
      </div>
    </motion.div>
  );
};

export default ConsumptionAlert;
