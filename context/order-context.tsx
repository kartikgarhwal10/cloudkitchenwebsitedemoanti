'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Order, OrderStatus } from '@/lib/types';
import { initialDemoOrders } from '@/lib/data/seed-data';

interface OrderContextType {
  orders: Order[];
  currentOrder: Order | null;
  getOrderById: (id: string) => Order | undefined;
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt' | 'timeline'>) => Order;
  updateOrderStatus: (id: string, newStatus: OrderStatus) => Order | null;
  setCurrentOrder: (order: Order | null) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(initialDemoOrders);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load orders from LocalStorage or seed data
  useEffect(() => {
    try {
      const saved = localStorage.getItem('urban_tadka_orders');
      if (saved) {
        setOrders(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error loading orders from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save orders to LocalStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('urban_tadka_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Error saving orders to localStorage', e);
    }
  }, [orders, isLoaded]);

  const getOrderById = useCallback(
    (id: string) => {
      return orders.find(
        (o) =>
          o.id === id ||
          o.orderNumber.toLowerCase() === id.toLowerCase() ||
          o.orderNumber.replace('#', '').toLowerCase() === id.toLowerCase()
      );
    },
    [orders]
  );

  const createOrder = useCallback(
    (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt' | 'timeline'>) => {
      const orderNumber = `UK${Math.floor(10000 + Math.random() * 90000)}`;
      const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      const newOrder: Order = {
        ...orderData,
        id: `ord-${Date.now()}`,
        orderNumber,
        estimatedDeliveryMinutes: 35,
        driverName: 'Vikram Gurjar',
        driverPhone: '+91 91234 56780',
        timeline: [
          { status: 'Pending', timestamp: nowTime, description: 'Order received by Urban Tadka', completed: true },
          { status: 'Confirmed', timestamp: nowTime, description: 'Kitchen accepted your order', completed: true },
          { status: 'Preparing', timestamp: 'Pending', description: 'Chef is cooking your fresh meal', completed: false },
          { status: 'Out for Delivery', timestamp: 'Pending', description: 'Rider is on the way', completed: false },
          { status: 'Delivered', timestamp: 'Pending', description: 'Enjoy your hot meal!', completed: false },
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCurrentOrder(newOrder);
      return newOrder;
    },
    []
  );

  const updateOrderStatus = useCallback((id: string, newStatus: OrderStatus) => {
    let updatedOrder: Order | null = null;
    const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    setOrders((prev) => {
      return prev.map((ord) => {
        if (ord.id === id || ord.orderNumber === id) {
          const statusOrder: OrderStatus[] = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
          const currentIdx = statusOrder.indexOf(newStatus);

          const updatedTimeline = ord.timeline.map((step, idx) => {
            if (idx <= currentIdx) {
              return {
                ...step,
                completed: true,
                timestamp: step.timestamp === 'Pending' ? nowTime : step.timestamp,
              };
            }
            return step;
          });

          updatedOrder = {
            ...ord,
            orderStatus: newStatus,
            timeline: updatedTimeline,
            paymentStatus: newStatus === 'Delivered' ? 'Paid' : ord.paymentStatus,
            estimatedDeliveryMinutes: newStatus === 'Delivered' ? 0 : ord.estimatedDeliveryMinutes,
            updatedAt: new Date().toISOString(),
          };
          return updatedOrder;
        }
        return ord;
      });
    });

    return updatedOrder;
  }, []);

  return (
    <OrderContext.Provider
      value={{
        orders,
        currentOrder,
        getOrderById,
        createOrder,
        updateOrderStatus,
        setCurrentOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
