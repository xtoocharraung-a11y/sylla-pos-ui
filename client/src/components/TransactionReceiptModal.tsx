import { useState } from "react";
import { X, Printer, RefreshCw, Download } from "lucide-react";

interface TransactionItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
}

interface TransactionReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactionId: string;
  items: TransactionItem[];
  subtotal: number;
  tax: number;
  total: number;
  timestamp: string;
  paymentMethod: string;
  customerName?: string;
  cashierName?: string;
}

/**
 * TransactionReceiptModal Component - Sylla POS
 * Warm Professional Design
 * - Displays itemized transaction details
 * - Print receipt functionality
 * - Refund option
 * - Professional receipt layout
 */

export default function TransactionReceiptModal({
  isOpen,
  onClose,
  transactionId,
  items,
  subtotal,
  tax,
  total,
  timestamp,
  paymentMethod,
  customerName = "Walk-in Customer",
  cashierName = "John Manager",
}: TransactionReceiptModalProps) {
  const [isPrinting, setIsPrinting] = useState(false);
  const [showRefundConfirm, setShowRefundConfirm] = useState(false);

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 100);
  };

  const handleRefund = () => {
    alert(`Refund initiated for Transaction #${transactionId}`);
    setShowRefundConfirm(false);
    onClose();
  };

  const handleDownloadPDF = () => {
    alert(`PDF receipt for Transaction #${transactionId} downloaded`);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-card rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
            <h2 className="text-display-sm text-foreground">Transaction Receipt</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <X size={24} className="text-foreground" />
            </button>
          </div>

          {/* Receipt Content */}
          <div className="p-6 space-y-6">
            {/* Store Header */}
            <div className="text-center border-b border-border pb-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>$</span>
                </div>
                <h3 className="text-display-sm text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                  Sylla Coffee Shop
                </h3>
              </div>
              <p className="text-body-sm text-muted-foreground">123 Main Street, Downtown</p>
              <p className="text-body-sm text-muted-foreground">Phone: +1 (555) 123-4567</p>
            </div>

            {/* Transaction Info */}
            <div className="grid grid-cols-2 gap-4 text-body-sm">
              <div>
                <p className="text-muted-foreground">Transaction ID</p>
                <p className="text-foreground font-semibold">#{transactionId}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Date & Time</p>
                <p className="text-foreground font-semibold">{timestamp}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Cashier</p>
                <p className="text-foreground font-semibold">{cashierName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Customer</p>
                <p className="text-foreground font-semibold">{customerName}</p>
              </div>
            </div>

            {/* Items Table */}
            <div className="border-t border-b border-border py-4">
              <div className="space-y-3">
                {/* Header */}
                <div className="grid grid-cols-12 gap-2 text-body-sm font-semibold text-foreground mb-3">
                  <div className="col-span-6">Item</div>
                  <div className="col-span-2 text-right">Qty</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>

                {/* Items */}
                {items.map((item) => (
                  <div key={item.id} className="grid grid-cols-12 gap-2 text-body-sm">
                    <div className="col-span-6 text-foreground">{item.name}</div>
                    <div className="col-span-2 text-right text-foreground">{item.quantity}</div>
                    <div className="col-span-2 text-right text-foreground">${item.price.toFixed(2)}</div>
                    <div className="col-span-2 text-right text-accent font-semibold">${item.subtotal.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-2 bg-muted/30 rounded-lg p-4">
              <div className="flex justify-between text-body-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-body-sm">
                <span className="text-muted-foreground">Tax (10%)</span>
                <span className="text-foreground">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-display-sm font-semibold border-t border-border pt-2 mt-2">
                <span className="text-foreground">Total</span>
                <span className="text-accent">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-secondary/10 rounded-lg p-4 border border-secondary/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-sm text-muted-foreground">Payment Method</p>
                  <p className="text-body-md font-semibold text-foreground">{paymentMethod}</p>
                </div>
                <div className="text-right">
                  <p className="text-body-sm text-muted-foreground">Amount Paid</p>
                  <p className="text-body-md font-semibold text-secondary">${total.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* Footer Message */}
            <div className="text-center border-t border-border pt-4">
              <p className="text-body-sm text-muted-foreground">Thank you for your purchase!</p>
              <p className="text-body-xs text-muted-foreground/60 mt-1">Please retain this receipt for your records</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-border">
              <button
                onClick={handlePrint}
                disabled={isPrinting}
                className="flex-1 btn-sylla-primary flex items-center justify-center gap-2"
              >
                <Printer size={18} />
                {isPrinting ? "Printing..." : "Print Receipt"}
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex-1 btn-sylla-secondary flex items-center justify-center gap-2"
              >
                <Download size={18} />
                Download PDF
              </button>
            </div>

            {/* Refund Section */}
            {!showRefundConfirm ? (
              <button
                onClick={() => setShowRefundConfirm(true)}
                className="w-full btn-sylla-secondary text-destructive hover:bg-destructive/10 flex items-center justify-center gap-2"
              >
                <RefreshCw size={18} />
                Request Refund
              </button>
            ) : (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 space-y-3">
                <p className="text-body-sm text-destructive font-semibold">
                  Are you sure you want to refund this transaction?
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleRefund}
                    className="flex-1 bg-destructive text-white px-4 py-2 rounded-lg hover:bg-destructive/90 transition-colors text-body-sm font-semibold"
                  >
                    Confirm Refund
                  </button>
                  <button
                    onClick={() => setShowRefundConfirm(false)}
                    className="flex-1 btn-sylla-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
          .no-print {
            display: none !important;
          }
          .fixed {
            position: static !important;
          }
        }
      `}</style>
    </>
  );
}
