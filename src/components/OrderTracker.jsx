import React, { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle2, Clock, MapPin, Printer, ArrowRight, RefreshCw, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function OrderTracker() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const url = user ? `/api/orders?userId=${user.id}&role=${user.role}` : '/api/orders';
      const res = await fetch(url);
      const data = await res.json();
      setOrders(data);
      if (data.length > 0 && !selectedOrder) {
        setSelectedOrder(data[0]);
      }
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [user]);

  // Printable Invoice Printer Handler
  const handlePrintInvoice = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <RefreshCw size={32} className="animate-spin" style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
        <h3>Loading your orders...</h3>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'var(--bg-tertiary)',
          display: 'inline-flex',
          alignItems: 'center',
          justify: 'center',
          color: 'var(--text-muted)',
          marginBottom: '1rem'
        }}>
          <Package size={40} />
        </div>
        <h2>No Orders Found</h2>
        <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 1.5rem 0' }}>
          You haven't placed any orders yet. Start shopping now!
        </p>
      </div>
    );
  }

  const currentOrder = selectedOrder || orders[0];

  return (
    <div className="container animate-fade" style={{ padding: '2rem 1.25rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Order History & Tracking</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Track real-time shipment status and view printable tax invoices
          </p>
        </div>

        <button onClick={fetchOrders} className="btn btn-secondary btn-sm">
          <RefreshCw size={14} />
          <span>Refresh</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        
        {/* Left: Orders List Side Menu */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Your Orders ({orders.length})</h3>
          
          {orders.map(order => {
            const isSelected = currentOrder?.id === order.id;
            return (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  background: isSelected ? 'var(--bg-secondary)' : 'var(--bg-tertiary)',
                  border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--border-color)'}`,
                  cursor: 'pointer',
                  boxShadow: isSelected ? 'var(--shadow-md)' : 'none',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--primary)' }}>
                    {order.id}
                  </span>
                  <span className={`badge ${
                    order.status === 'Delivered' ? 'badge-success' : 
                    order.status === 'Cancelled' ? 'badge-danger' : 'badge-warning'
                  }`}>
                    {order.status}
                  </span>
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Placed on {new Date(order.createdAt).toLocaleDateString()} • {order.items.length} item(s)
                </div>

                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>
                  ₹{order.total.toLocaleString('en-IN')}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Selected Order Live Tracking & Details */}
        {currentOrder && (
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}>
            
            {/* Top Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tracking Order Number</span>
                <h2 style={{ fontSize: '1.35rem', color: 'var(--primary)' }}>{currentOrder.id}</h2>
              </div>

              <button 
                onClick={() => setShowInvoiceModal(true)}
                className="btn btn-outline btn-sm"
              >
                <Printer size={16} />
                <span>View & Print Tax Invoice</span>
              </button>
            </div>

            {/* Visual Step-by-Step Order Timeline Tracker */}
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1.25rem' }}>Shipment Timeline</h4>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  left: '30px',
                  right: '30px',
                  height: '4px',
                  background: 'var(--border-color)',
                  zIndex: 1
                }}>
                  <div style={{
                    height: '100%',
                    background: 'var(--primary)',
                    width: `${
                      currentOrder.status === 'Order Placed' ? '0%' :
                      currentOrder.status === 'Processing' ? '25%' :
                      currentOrder.status === 'Shipped' ? '50%' :
                      currentOrder.status === 'Out for Delivery' ? '75%' :
                      currentOrder.status === 'Delivered' ? '100%' : '0%'
                    }`,
                    transition: 'width var(--transition-normal)'
                  }} />
                </div>

                {currentOrder.timeline.map((step, idx) => (
                  <div 
                    key={idx}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      position: 'relative',
                      zIndex: 2,
                      width: '80px',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: step.completed ? 'var(--primary)' : 'var(--bg-tertiary)',
                      color: step.completed ? '#ffffff' : 'var(--text-muted)',
                      border: `3px solid var(--bg-secondary)`,
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'center',
                      marginBottom: '8px',
                      boxShadow: step.completed ? 'var(--shadow-sm)' : 'none'
                    }}>
                      <CheckCircle2 size={18} />
                    </div>

                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: step.completed ? 700 : 500,
                      color: step.completed ? 'var(--text-main)' : 'var(--text-muted)'
                    }}>
                      {step.status}
                    </span>

                    {step.timestamp && (
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {new Date(step.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Order Items Table */}
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem' }}>Purchased Items</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {currentOrder.items.map((item, idx) => (
                  <div 
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'space-between',
                      padding: '10px 14px',
                      background: 'var(--bg-tertiary)',
                      borderRadius: 'var(--radius-md)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img src={item.image} alt={item.title} style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{item.title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</div>
                      </div>
                    </div>

                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      ₹{(item.quantity * item.price).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address Summary */}
            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={16} color="var(--primary)" />
                <span>Delivery Address</span>
              </div>
              <div style={{ color: 'var(--text-muted)' }}>
                {currentOrder.shippingAddress.fullName}<br />
                {currentOrder.shippingAddress.addressLine}, {currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.state} {currentOrder.shippingAddress.postalCode}<br />
                Phone: {currentOrder.customerPhone || 'N/A'}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Printable Invoice Modal */}
      {showInvoiceModal && currentOrder && (
        <div className="modal-overlay" onClick={() => setShowInvoiceModal(false)}>
          <div 
            className="modal-content animate-scale" 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '600px', padding: '2.5rem', background: '#ffffff', color: '#0f172a' }}
            id="printable-invoice"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#4f46e5' }}>ShopNexus Tax Invoice</h1>
                <p style={{ fontSize: '0.8rem', color: '#64748b' }}>GST Compliant Tax Receipt</p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Invoice #{currentOrder.id}</h3>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Date: {new Date(currentOrder.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
              <div>
                <strong style={{ color: '#475569' }}>Billed To:</strong>
                <div>{currentOrder.customerName}</div>
                <div>{currentOrder.customerEmail}</div>
                <div>{currentOrder.customerPhone}</div>
              </div>
              <div>
                <strong style={{ color: '#475569' }}>Shipping Address:</strong>
                <div>{currentOrder.shippingAddress.addressLine}</div>
                <div>{currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.state} {currentOrder.shippingAddress.postalCode}</div>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #cbd5e1' }}>
                  <th style={{ textAlign: 'left', padding: '8px' }}>Item Description</th>
                  <th style={{ textAlign: 'center', padding: '8px' }}>Qty</th>
                  <th style={{ textAlign: 'right', padding: '8px' }}>Price</th>
                  <th style={{ textAlign: 'right', padding: '8px' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {currentOrder.items.map((it, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '8px' }}>{it.title}</td>
                    <td style={{ textAlign: 'center', padding: '8px' }}>{it.quantity}</td>
                    <td style={{ textAlign: 'right', padding: '8px' }}>₹{it.price.toLocaleString('en-IN')}</td>
                    <td style={{ textAlign: 'right', padding: '8px' }}>₹{(it.quantity * it.price).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ textAlign: 'right', fontSize: '0.9rem', marginBottom: '2rem' }}>
              <div>Subtotal: ₹{currentOrder.subtotal.toLocaleString('en-IN')}</div>
              <div>Discount: -₹{currentOrder.discount.toLocaleString('en-IN')}</div>
              <div>Shipping: ₹{currentOrder.shipping.toLocaleString('en-IN')}</div>
              <div>GST (18%): ₹{currentOrder.tax.toLocaleString('en-IN')}</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#4f46e5', marginTop: '6px' }}>
                Total Paid: ₹{currentOrder.total.toLocaleString('en-IN')}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }} className="no-print">
              <button onClick={() => setShowInvoiceModal(false)} className="btn btn-secondary">Close</button>
              <button onClick={handlePrintInvoice} className="btn btn-primary">
                <Printer size={16} />
                <span>Print Invoice</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
