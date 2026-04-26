import { CheckCircle } from "lucide-react";

interface Transaction {
  id: number;
  items: number;
  total: number;
  time: string;
  status: "completed" | "pending" | "cancelled";
}

interface TransactionHistoryProps {
  transactions: Transaction[];
  onTransactionClick?: (transactionId: number) => void;
}

/**
 * TransactionHistory Component - Sylla POS
 * Warm Professional Design
 * - Displays recent transactions in a clean list
 * - Status indicators with color coding
 * - Responsive layout
 */

export default function TransactionHistory({ transactions, onTransactionClick }: TransactionHistoryProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-secondary/10 text-secondary";
      case "pending":
        return "bg-accent/10 text-accent";
      case "cancelled":
        return "bg-destructive/10 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-2">
      {transactions.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-body-md text-muted-foreground">No transactions yet</p>
        </div>
      ) : (
        transactions.map((transaction) => (
          <div
            key={transaction.id}
            onClick={() => onTransactionClick?.(transaction.id)}
            className="flex items-center justify-between p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors duration-200 cursor-pointer"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                <CheckCircle size={20} className="text-secondary" />
              </div>
              <div>
                <p className="font-body font-semibold text-foreground">
                  Transaction #{transaction.id}
                </p>
                <p className="text-body-sm text-muted-foreground">
                  {transaction.items} items • {transaction.time}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg text-accent" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                ${transaction.total.toFixed(2)}
              </p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${getStatusColor(
                  transaction.status
                )}`}
              >
                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
