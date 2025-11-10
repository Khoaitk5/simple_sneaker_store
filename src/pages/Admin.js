import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

const Admin = () => {
  const { state, updateOrderStatus } = useContext(StoreContext);
  const { orders } = state;

  const handleStatusChange = async (orderId, newStatus) => {
    await updateOrderStatus(orderId, newStatus);
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: "warning",
      completed: "success",
      cancelled: "danger",
    };
    return badges[status] || "secondary";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const calculateTotal = (items) => {
    return items.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );
  };

  return (
    <div>
      <h1 className="mb-4">Admin Dashboard - Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted">No orders yet.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.customerEmail}</td>
                  <td>
                    <ul className="list-unstyled mb-0">
                      {order.items.map((item, idx) => (
                        <li key={idx}>
                          {item.name} x{item.quantity || 1}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>${calculateTotal(order.items).toFixed(2)}</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      style={{
                        minWidth: "120px",
                        cursor: "pointer",
                      }}
                    >
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admin;

