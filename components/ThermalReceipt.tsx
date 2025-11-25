import React, { useMemo } from 'react';
import type { Invoice, AppSettings, Service, Employee } from '../types';

interface ThermalReceiptProps {
  invoice: Invoice;
  settings: AppSettings;
  services: Service[];
  employees: Employee[];
}

const ThermalReceipt: React.FC<ThermalReceiptProps> = ({ invoice, settings, services, employees }) => {
  const { thermalPrint: thermalPrintSettings, companyDetails } = settings;
  const { defaultCurrencySymbol } = settings.generalApp;
  
  // Use Source Code Pro or monospace for thermal alignment
  const fontStyle = { fontFamily: "'Source Code Pro', monospace" };
  const companyLogoToUse = thermalPrintSettings.companyLogo || companyDetails.logo;

  // Helper to format currency
  const fmt = (amount: number) => `${defaultCurrencySymbol}${amount.toFixed(2)}`;

  // Group items to handle Qty
  const groupedItems = useMemo(() => {
    const groups: Record<string, { 
      serviceId: string; 
      name: string; 
      qty: number; 
      unitPrice: number; 
      total: number; 
      mrp: number; 
      savings: number;
      employeeId: string;
    }> = {};

    invoice.items.forEach(item => {
      const service = services.find(s => s.id === item.serviceId);
      const key = `${item.serviceId}-${item.price}-${item.employeeId}`; // Group by ID, sold price, and therapist
      
      const mrp = service ? service.price : item.price;
      const savingsPerUnit = Math.max(0, mrp - item.price);

      if (!groups[key]) {
        groups[key] = {
          serviceId: item.serviceId,
          name: service?.name || 'Unknown Item',
          qty: 0,
          unitPrice: item.price,
          total: 0,
          mrp: mrp,
          savings: 0,
          employeeId: item.employeeId
        };
      }
      groups[key].qty += 1;
      groups[key].total += item.price;
      groups[key].savings += savingsPerUnit;
    });

    return Object.values(groups);
  }, [invoice.items, services]);

  const totalQty = groupedItems.reduce((acc, item) => acc + item.qty, 0);

  // Extract unique therapist names for footer
  const therapistNames = Array.from(new Set(groupedItems.map(item => {
      const emp = employees.find(e => e.id === item.employeeId);
      return emp ? emp.name : '';
  }).filter(n => n))).join(', ');

  const Divider = () => <div className="border-b border-black border-dashed my-2"></div>;

  return (
    <div className="bg-white text-black p-2 max-w-[80mm] mx-auto text-xs leading-tight uppercase" style={fontStyle}>
      
      {/* Header Section */}
      <div className="text-center mb-2">
        {companyLogoToUse && (
          <img src={companyLogoToUse} alt="Logo" className="mx-auto h-12 object-contain mb-2" />
        )}
        <h1 style={{ fontSize: `${thermalPrintSettings.orgNameFontSize}px` }} className="font-bold mb-1">
          {companyDetails.spaName.toUpperCase()}
        </h1>
        {thermalPrintSettings.printCompanyDetails && (
          <div className="text-[10px]">
            <p style={{ fontSize: `${thermalPrintSettings.companyNameFontSize}px` }} className="font-semibold">
                {companyDetails.addressLine1.toUpperCase()}
            </p>
            {companyDetails.addressLine2 && <p>{companyDetails.addressLine2.toUpperCase()}</p>}
            <p>{companyDetails.city.toUpperCase()}, {companyDetails.state.toUpperCase()} - {companyDetails.zipCode}</p>
            <p className="mt-1 font-bold">PHONE: {companyDetails.phone}</p>
          </div>
        )}
      </div>

      <Divider />

      {/* Customer Details */}
      <div className="flex flex-col space-y-1">
        <div>NAME: <span className="font-semibold">{invoice.customerName.toUpperCase()}</span></div>
        {/* We assume phone might be available via invoice customer lookup or passed, but invoice obj currently has limited customer fields. 
            If specific customer phone is needed on invoice object, it should be added to type. 
            For now, we omit if not present or just show label. */}
        {/* <div>PHONE: {invoice.customerPhone}</div> */}
      </div>

      <Divider />

      {/* Bill Details */}
      <div className="flex flex-wrap justify-between">
        <div className="w-1/2">BILL NO: {invoice.id}</div>
        <div className="w-1/2 text-right">DATE: {new Date(invoice.date).toLocaleDateString()}</div>
        <div className="w-full text-right">TIME: {new Date(invoice.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
      </div>

      <Divider />

      {/* Items Table */}
      <div className="w-full">
        <div className="flex font-bold border-b border-black border-dashed pb-1 mb-1">
          <span className="w-full">ITEM NAME</span>
        </div>
        <div className="flex font-bold text-[10px] mb-1">
            <span className="w-1/2">QTY X PRICE</span>
            <span className="w-1/2 text-right">AMOUNT (SAVINGS)</span>
        </div>

        <div className="space-y-2">
            {groupedItems.map((item, index) => (
                <div key={index} className="flex flex-col">
                    <span className="font-semibold">
                        {item.name} {item.mrp > item.unitPrice && `[MRP ${item.mrp}]`}
                    </span>
                    <div className="flex justify-between">
                        <span>
                            {item.qty} X {item.unitPrice.toFixed(2)}
                        </span>
                        <span>
                            {item.total.toFixed(2)} {item.savings > 0 && `(${item.savings.toFixed(2)})`}
                        </span>
                    </div>
                    {thermalPrintSettings.printItemDescription && (
                         // Optional description line if needed
                         <span className="text-[9px] text-gray-600 italic"></span>
                    )}
                </div>
            ))}
        </div>
      </div>

      <Divider />

      {/* Totals */}
      <div className="text-right space-y-1">
        <div className="flex justify-between">
            <span>ITEMS/QTY:</span>
            <span>{groupedItems.length} / {totalQty}</span>
        </div>
        
        <div className="flex justify-between font-bold">
            <span>SUBTOTAL:</span>
            <span>{fmt(invoice.subtotal)}</span>
        </div>
        
        {invoice.discount > 0 && (
            <div className="flex justify-between">
                <span>DISCOUNT:</span>
                <span>- {fmt(invoice.discount)}</span>
            </div>
        )}

        {thermalPrintSettings.printTaxableAmount && (
             <div className="flex justify-between text-[10px]">
                <span>TAXABLE:</span>
                <span>{fmt(invoice.subtotal - invoice.discount)}</span>
            </div>
        )}

        <div className="flex justify-between text-[10px]">
            <span>TAX ({settings.vatRate}%):</span>
            <span>{fmt(invoice.taxAmount)}</span>
        </div>

        <div className="flex justify-between text-lg font-bold border-t border-black border-dashed pt-1 mt-1">
            <span>TOTAL AMOUNT:</span>
            <span>{fmt(invoice.total)}</span>
        </div>
        
        {thermalPrintSettings.showCashReceived && (
             <div className="flex justify-between text-[10px] mt-1">
                <span>MODE:</span>
                <span>{invoice.paymentMode.toUpperCase()}</span>
            </div>
        )}
      </div>

      <Divider />

      {/* QR Codes */}
      <div className="flex flex-col items-center space-y-4 my-4">
        {thermalPrintSettings.showGoogleReviewsQR && (
             <div className="text-center">
                {/* Placeholder for QR Code generation library */}
                <div className="border-2 border-black p-1 inline-block">
                    <QrCodePlaceholder size={80} />
                </div>
                <p className="font-bold mt-1 text-[10px]">REVIEW US ON GOOGLE!</p>
             </div>
        )}
        
        {thermalPrintSettings.showPaymentQR && (
            <div className="text-center">
                 <div className="border-2 border-black p-1 inline-block">
                    <QrCodePlaceholder size={80} />
                </div>
                <p className="font-bold mt-1 text-[10px]">TERMS AND CONDITIONS</p>
            </div>
        )}
      </div>

      {thermalPrintSettings.printTerms && (
          <div className="text-center text-[10px] mb-2 whitespace-pre-wrap">
              {thermalPrintSettings.notes}
          </div>
      )}

      {/* Footer for Therapist/Time (Manual Entry Placeholders) */}
      <div className="border-t border-black border-dashed pt-2 mt-4 text-[10px] space-y-2">
        <div className="flex justify-between items-end">
            <span>THERAPIST: {therapistNames || '____________________'}</span>
            <span>ROOM: ________</span>
        </div>
        <div className="flex justify-between items-end pt-2">
            <span>IN TIME: ____________________</span>
            <span>OUT TIME: ____________________</span>
        </div>
      </div>
      
      <div className="text-center mt-4 text-[9px]">
        <p>*** THANK YOU VISIT AGAIN ***</p>
      </div>

    </div>
  );
};

// Simple visual placeholder for QR code to avoid external dependency issues in this snippet
const QrCodePlaceholder: React.FC<{size: number}> = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="100" height="100" fill="white"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M10 10H40V40H10V10ZM20 20V30H30V20H20Z" fill="black"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M60 10H90V40H60V10ZM70 20V30H80V20H70Z" fill="black"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M10 60H40V90H10V60ZM20 70V80H30V70H20Z" fill="black"/>
        <rect x="50" y="50" width="10" height="10" fill="black"/>
        <rect x="70" y="50" width="10" height="10" fill="black"/>
        <rect x="50" y="70" width="10" height="10" fill="black"/>
        <rect x="80" y="80" width="10" height="10" fill="black"/>
        <rect x="60" y="60" width="20" height="20" fill="black"/>
    </svg>
);

export default ThermalReceipt;
