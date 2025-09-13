import { useState } from "react";

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Hearing Scheduled",
      message: "Hearing for Case #2456 has been scheduled for December 15, 2023 at 10:00 AM",
      type: "hearing",
      date: "2023-12-10",
      time: "09:30 AM",
      read: false,
      recipient: "user"
    },
    {
      id: 2,
      title: "Court Holiday",
      message: "Court will be closed on December 25, 2023 for Christmas holiday",
      type: "holiday",
      date: "2023-12-20",
      time: "02:15 PM",
      read: true,
      recipient: "both"
    },
    {
      id: 3,
      title: "Weekend Notice",
      message: "Reminder: Court is closed on weekends. No hearings scheduled for Saturday and Sunday",
      type: "weekend",
      date: "2023-12-08",
      time: "11:45 AM",
      read: false,
      recipient: "both"
    },
    {
      id: 4,
      title: "Document Submission",
      message: "Please submit all required documents for Case #2389 by December 12, 2023",
      type: "reminder",
      date: "2023-12-05",
      time: "04:20 PM",
      read: true,
      recipient: "lawyer"
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingNotification, setEditingNotification] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    type: "hearing",
    date: "",
    time: "",
    recipient: "both"
  });

  // Create a new notification
  const handleCreate = () => {
    setEditingNotification(null);
    setFormData({
      title: "",
      message: "",
      type: "hearing",
      date: "",
      time: "",
      recipient: "both"
    });
    setShowForm(true);
  };

  // Edit a notification
  const handleEdit = (notification) => {
    setEditingNotification(notification);
    setFormData(notification);
    setShowForm(true);
  };

  // Save notification (create or update)
  const handleSave = () => {
    if (editingNotification) {
      // Update existing notification
      setNotifications(notifications.map(n => 
        n.id === editingNotification.id ? { ...formData, id: editingNotification.id } : n
      ));
    } else {
      // Create new notification
      const newNotification = {
        ...formData,
        id: Math.max(...notifications.map(n => n.id)) + 1,
        read: false
      };
      setNotifications([newNotification, ...notifications]);
    }
    setShowForm(false);
  };

  // Delete a notification
  const handleDelete = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  // Mark as read/unread
  const toggleReadStatus = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: !n.read } : n
    ));
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  // Filter notifications by type
  const [filter, setFilter] = useState("all");
  const filteredNotifications = notifications.filter(n => 
    filter === "all" ? true : n.type === filter
  );

  // Count unread notifications
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#571414]">Notifications</h1>
          <p className="text-sm text-[#771d1d]">
            {unreadCount} unread {unreadCount === 1 ? 'notification' : 'notifications'}
          </p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={markAllAsRead}
            className="px-4 py-2 bg-[#771d1d] text-white rounded-lg hover:bg-[#571414] transition-colors"
          >
            Mark All as Read
          </button>
          <button 
            onClick={handleCreate}
            className="px-4 py-2 bg-[#981b1b] text-white rounded-lg hover:bg-[#7a1515] transition-colors"
          >
            + New Notification
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-3 overflow-x-auto pb-2">
        {["all", "hearing", "holiday", "weekend", "reminder"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              filter === type
                ? "bg-[#771d1d] text-white"
                : "bg-[#fde8e8] text-[#771d1d] hover:bg-[#fbd5d5]"
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Notification Form */}
      {showForm && (
        <div className="bg-white p-5 rounded-xl shadow-lg border border-[#fbd5d5]">
          <h2 className="text-lg font-semibold text-[#571414] mb-4">
            {editingNotification ? "Edit Notification" : "Create New Notification"}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#771d1d] mb-1">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                placeholder="Enter notification title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#771d1d] mb-1">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                rows="3"
                placeholder="Enter notification message"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#771d1d] mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                >
                  <option value="hearing">Hearing</option>
                  <option value="holiday">Holiday</option>
                  <option value="weekend">Weekend</option>
                  <option value="reminder">Reminder</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#771d1d] mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#771d1d] mb-1">Time</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#771d1d] mb-1">Recipient</label>
              <div className="flex space-x-4">
                {["user", "lawyer", "both"].map((recipient) => (
                  <label key={recipient} className="flex items-center">
                    <input
                      type="radio"
                      name="recipient"
                      value={recipient}
                      checked={formData.recipient === recipient}
                      onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                      className="text-[#771d1d] focus:ring-[#771d1d]"
                    />
                    <span className="ml-2 text-sm text-[#771d1d]">
                      {recipient.charAt(0).toUpperCase() + recipient.slice(1)}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-[#771d1d] text-[#771d1d] rounded-lg hover:bg-[#fde8e8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-[#771d1d] text-white rounded-lg hover:bg-[#571414] transition-colors"
              >
                {editingNotification ? "Update" : "Create"} Notification
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notifications List */}
      <div className="bg-white rounded-xl shadow-lg border border-[#fbd5d5] overflow-hidden">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-[#fde8e8] flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#771d1d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-[#571414]">No notifications found</h3>
            <p className="text-sm text-[#771d1d] mt-1">Create a new notification or try a different filter</p>
          </div>
        ) : (
          <div className="divide-y divide-[#fbd5d5]">
            {filteredNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-5 transition-colors ${notification.read ? 'bg-white' : 'bg-[#fdf7f7]'}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-start space-x-3">
                    <div className={`mt-1 w-3 h-3 rounded-full ${notification.read ? 'bg-[#fbd5d5]' : 'bg-[#981b1b]'}`}></div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-[#571414]">{notification.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          notification.type === 'hearing' ? 'bg-[#fde8e8] text-[#981b1b]' :
                          notification.type === 'holiday' ? 'bg-[#fdf2f2] text-[#c15858]' :
                          notification.type === 'weekend' ? 'bg-[#fef6e6] text-[#d97706]' :
                          'bg-[#e6f4ff] text-[#1a56db]'
                        }`}>
                          {notification.type}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          notification.recipient === 'user' ? 'bg-[#fce7f3] text-[#be185d]' :
                          notification.recipient === 'lawyer' ? 'bg-[#e0e7ff] text-[#3730a3]' :
                          'bg-[#dcfce7] text-[#166534]'
                        }`}>
                          {notification.recipient}
                        </span>
                      </div>
                      <p className="text-[#771d1d] mt-1">{notification.message}</p>
                      <p className="text-xs text-[#c15858] mt-2">
                        {notification.date} • {notification.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleReadStatus(notification.id)}
                      className="p-2 text-[#771d1d] hover:bg-[#fde8e8] rounded-lg transition-colors"
                      title={notification.read ? "Mark as unread" : "Mark as read"}
                    >
                      {notification.read ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      )}
                    </button>
                    <button
                      onClick={() => handleEdit(notification)}
                      className="p-2 text-[#771d1d] hover:bg-[#fde8e8] rounded-lg transition-colors"
                      title="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(notification.id)}
                      className="p-2 text-[#771d1d] hover:bg-[#fde8e8] rounded-lg transition-colors"
                      title="Delete"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}