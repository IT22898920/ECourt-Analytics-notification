import { useState, useEffect } from "react";
import apiService from "../services/api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingNotification, setEditingNotification] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    type: "case_update",
    priority: "medium",
    caseNumber: "",
    scheduledDate: "",
    recipientEmail: ""
  });

  // Load notifications on component mount
  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const response = await apiService.getNotifications();
      setNotifications(response.data || []);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error loading notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create a new notification
  const handleCreate = () => {
    setEditingNotification(null);
    setFormData({
      title: "",
      message: "",
      type: "case_update",
      priority: "medium",
      caseNumber: "",
      scheduledDate: "",
      recipientEmail: ""
    });
    setShowForm(true);
  };

  // Edit a notification
  const handleEdit = (notification) => {
    setEditingNotification(notification);
    setFormData({
      title: notification.title || "",
      message: notification.message || "",
      type: notification.type || "case_update",
      priority: notification.priority || "medium",
      caseNumber: notification.caseNumber || "",
      scheduledDate: notification.scheduledDate ? notification.scheduledDate.split('T')[0] : "",
      recipientEmail: notification.recipientEmail || ""
    });
    setShowForm(true);
  };

  // Save notification (create or update)
  const handleSave = async () => {
    try {
      if (editingNotification) {
        await apiService.updateNotification(editingNotification._id, formData);
      } else {
        await apiService.createNotification(formData);
      }
      setShowForm(false);
      await loadNotifications();
    } catch (err) {
      setError(err.message);
      console.error('Error saving notification:', err);
    }
  };

  // Delete a notification
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this notification?')) {
      try {
        await apiService.deleteNotification(id);
        await loadNotifications();
      } catch (err) {
        setError(err.message);
        console.error('Error deleting notification:', err);
      }
    }
  };

  // Mark as read/unread
  const toggleReadStatus = async (id) => {
    try {
      const notification = notifications.find(n => n._id === id);
      if (notification.status === 'read') {
        await apiService.markAsUnread(id);
      } else {
        await apiService.markAsRead(id);
      }
      await loadNotifications();
    } catch (err) {
      setError(err.message);
      console.error('Error updating notification status:', err);
    }
  };

  // Mark all as read
  const markAllAsRead = async () => {
    try {
      const unreadNotifications = notifications.filter(n => n.status !== 'read');
      await Promise.all(
        unreadNotifications.map(n => apiService.markAsRead(n._id))
      );
      await loadNotifications();
    } catch (err) {
      setError(err.message);
      console.error('Error marking all as read:', err);
    }
  };

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  
  // Filter notifications by search term, type, and date range
  const filteredNotifications = notifications.filter(n => {
    const matchesSearch = searchTerm === "" || 
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (n.caseNumber && n.caseNumber.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (n.recipientEmail && n.recipientEmail.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = filter === "all" || n.type === filter;
    
    const matchesDateRange = (!dateRange.start || new Date(n.createdAt) >= new Date(dateRange.start)) &&
                            (!dateRange.end || new Date(n.createdAt) <= new Date(dateRange.end));
    
    return matchesSearch && matchesType && matchesDateRange;
  });

  // Count unread notifications
  const unreadCount = notifications.filter(n => n.status !== 'read').length;

  // Report generation functions
  const generateCSVReport = () => {
    const csvHeader = "Title,Message,Type,Priority,Status,Case Number,Recipient Email,Created Date\n";
    const csvData = filteredNotifications.map(n => 
      `"${n.title}","${n.message}","${n.type}","${n.priority}","${n.status}","${n.caseNumber || ''}","${n.recipientEmail || ''}","${new Date(n.createdAt).toLocaleDateString()}"`
    ).join('\n');
    
    const blob = new Blob([csvHeader + csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notifications-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const generateJSONReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      totalNotifications: filteredNotifications.length,
      unreadCount: filteredNotifications.filter(n => n.status !== 'read').length,
      filters: { searchTerm, filter, dateRange },
      notifications: filteredNotifications.map(n => ({
        id: n._id,
        title: n.title,
        message: n.message,
        type: n.type,
        priority: n.priority,
        status: n.status,
        caseNumber: n.caseNumber,
        recipientEmail: n.recipientEmail,
        createdAt: n.createdAt,
        updatedAt: n.updatedAt
      }))
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notifications-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const generateSummaryReport = () => {
    const summary = {
      total: filteredNotifications.length,
      unread: filteredNotifications.filter(n => n.status !== 'read').length,
      byType: {},
      byPriority: {},
      byStatus: {},
      recentActivity: filteredNotifications
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 10)
    };

    ['case_update', 'hearing', 'document', 'payment', 'general'].forEach(type => {
      summary.byType[type] = filteredNotifications.filter(n => n.type === type).length;
    });

    ['urgent', 'high', 'medium', 'low'].forEach(priority => {
      summary.byPriority[priority] = filteredNotifications.filter(n => n.priority === priority).length;
    });

    ['unread', 'read', 'archived'].forEach(status => {
      summary.byStatus[status] = filteredNotifications.filter(n => n.status === status).length;
    });

    const reportContent = `
NOTIFICATIONS SUMMARY REPORT
Generated: ${new Date().toLocaleString()}
Filters Applied: Search="${searchTerm}", Type="${filter}", Date Range="${dateRange.start} to ${dateRange.end}"

OVERVIEW:
- Total Notifications: ${summary.total}
- Unread: ${summary.unread}
- Read: ${summary.byStatus.read || 0}

BY TYPE:
- Case Updates: ${summary.byType.case_update || 0}
- Hearings: ${summary.byType.hearing || 0}
- Documents: ${summary.byType.document || 0}
- Payments: ${summary.byType.payment || 0}
- General: ${summary.byType.general || 0}

BY PRIORITY:
- Urgent: ${summary.byPriority.urgent || 0}
- High: ${summary.byPriority.high || 0}
- Medium: ${summary.byPriority.medium || 0}
- Low: ${summary.byPriority.low || 0}

RECENT ACTIVITY (Last 10):
${summary.recentActivity.map((n, i) => 
  `${i + 1}. ${n.title} (${n.type} - ${n.priority}) - ${new Date(n.createdAt).toLocaleDateString()}`
).join('\n')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notifications-summary-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const generatePDFReport = async () => {
    try {
      // Dynamic import for better compatibility
      const { jsPDF } = await import('jspdf');
      await import('jspdf-autotable');
      
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.width;
      const margin = 14;
      
      // Header
      doc.setFontSize(20);
      doc.setTextColor(87, 20, 20); // #571414
      doc.text('ECourt Analytics - Notifications Report', margin, 20);
      
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated: ${new Date().toLocaleString()}`, margin, 28);
      doc.text(`Filters: Search="${searchTerm}", Type="${filter}", Date Range="${dateRange.start} to ${dateRange.end}"`, margin, 34);
      
      // Summary Statistics
      doc.setFontSize(14);
      doc.setTextColor(87, 20, 20);
      doc.text('Summary Statistics', margin, 45);
      
      const summary = {
        total: filteredNotifications.length,
        unread: filteredNotifications.filter(n => n.status !== 'read').length,
        byType: {},
        byPriority: {}
      };

      ['case_update', 'hearing', 'document', 'payment', 'general'].forEach(type => {
        summary.byType[type] = filteredNotifications.filter(n => n.type === type).length;
      });

      ['urgent', 'high', 'medium', 'low'].forEach(priority => {
        summary.byPriority[priority] = filteredNotifications.filter(n => n.priority === priority).length;
      });

      doc.setFontSize(10);
      doc.setTextColor(50, 50, 50);
      let yPos = 52;
      doc.text(`Total Notifications: ${summary.total}`, margin, yPos);
      yPos += 6;
      doc.text(`Unread: ${summary.unread} | Read: ${summary.total - summary.unread}`, margin, yPos);
      yPos += 10;

      // Type breakdown
      doc.setFontSize(12);
      doc.setTextColor(87, 20, 20);
      doc.text('By Type:', margin, yPos);
      yPos += 8;
      doc.setFontSize(10);
      doc.setTextColor(50, 50, 50);
      Object.entries(summary.byType).forEach(([type, count]) => {
        if (count > 0) {
          const displayType = type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
          doc.text(`• ${displayType}: ${count}`, margin + 10, yPos);
          yPos += 5;
        }
      });

      yPos += 5;
      doc.setFontSize(12);
      doc.setTextColor(87, 20, 20);
      doc.text('By Priority:', margin, yPos);
      yPos += 8;
      doc.setFontSize(10);
      doc.setTextColor(50, 50, 50);
      Object.entries(summary.byPriority).forEach(([priority, count]) => {
        if (count > 0) {
          const displayPriority = priority.charAt(0).toUpperCase() + priority.slice(1);
          doc.text(`• ${displayPriority}: ${count}`, margin + 10, yPos);
          yPos += 5;
        }
      });

      // Notifications Table
      yPos += 10;
      doc.setFontSize(14);
      doc.setTextColor(87, 20, 20);
      doc.text('Notifications Details', margin, yPos);
      yPos += 8;

      if (filteredNotifications.length > 0) {
        const tableData = filteredNotifications.map(n => [
          n.title.length > 30 ? n.title.substring(0, 30) + '...' : n.title,
          n.type.replace('_', ' '),
          n.priority,
          n.status,
          n.caseNumber || '-',
          new Date(n.createdAt).toLocaleDateString()
        ]);

        doc.autoTable({
          startY: yPos,
          head: [['Title', 'Type', 'Priority', 'Status', 'Case #', 'Date']],
          body: tableData,
          theme: 'grid',
          headStyles: {
            fillColor: [87, 20, 20],
            textColor: 255,
            fontSize: 10
          },
          bodyStyles: {
            fontSize: 9,
            textColor: 50
          },
          alternateRowStyles: {
            fillColor: [252, 232, 232]
          },
          margin: { left: margin, right: margin },
          columnStyles: {
            0: { cellWidth: 50 },
            1: { cellWidth: 25 },
            2: { cellWidth: 20 },
            3: { cellWidth: 20 },
            4: { cellWidth: 25 },
            5: { cellWidth: 25 }
          }
        });
      } else {
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text('No notifications match the current filters.', margin, yPos);
      }

      // Footer
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
          `ECourt Analytics - Page ${i} of ${pageCount}`,
          pageWidth - margin - 50,
          doc.internal.pageSize.height - 10
        );
      }

      doc.save(`notifications-report-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      
      // Fallback: Generate a basic HTML report that can be printed as PDF
      const fallbackHTML = `
        <html>
          <head>
            <title>ECourt Analytics - Notifications Report</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
              h1 { color: #571414; border-bottom: 2px solid #571414; padding-bottom: 10px; }
              h2 { color: #771d1d; margin-top: 30px; }
              table { width: 100%; border-collapse: collapse; margin: 20px 0; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #571414; color: white; }
              tr:nth-child(even) { background-color: #f9f9f9; }
              .summary { background-color: #fde8e8; padding: 15px; border-radius: 5px; margin: 20px 0; }
              .priority-urgent { color: #dc2626; font-weight: bold; }
              .priority-high { color: #d97706; font-weight: bold; }
              .priority-medium { color: #2563eb; }
              .priority-low { color: #6b7280; }
            </style>
          </head>
          <body>
            <h1>ECourt Analytics - Notifications Report</h1>
            <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>Filters:</strong> Search="${searchTerm}", Type="${filter}", Date Range="${dateRange.start} to ${dateRange.end}"</p>
            
            <div class="summary">
              <h2>Summary Statistics</h2>
              <p><strong>Total Notifications:</strong> ${filteredNotifications.length}</p>
              <p><strong>Unread:</strong> ${filteredNotifications.filter(n => n.status !== 'read').length}</p>
              <p><strong>Read:</strong> ${filteredNotifications.filter(n => n.status === 'read').length}</p>
            </div>
            
            <h2>Notifications Details</h2>
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Case Number</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                ${filteredNotifications.map(n => `
                  <tr>
                    <td>${n.title}</td>
                    <td>${n.type.replace('_', ' ')}</td>
                    <td class="priority-${n.priority}">${n.priority}</td>
                    <td>${n.status}</td>
                    <td>${n.caseNumber || '-'}</td>
                    <td>${new Date(n.createdAt).toLocaleDateString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            
            <script>
              window.onload = function() {
                if (confirm('PDF generation failed. Would you like to print this report instead?')) {
                  window.print();
                }
              }
            </script>
          </body>
        </html>
      `;
      
      const blob = new Blob([fallbackHTML], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const newWindow = window.open(url, '_blank');
      if (newWindow) {
        newWindow.onload = () => {
          window.URL.revokeObjectURL(url);
        };
      } else {
        alert('PDF generation failed and popup blocked. Please allow popups and try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-xl shadow-lg border border-[#fbd5d5] p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#771d1d]"></div>
            <span className="ml-3 text-[#771d1d]">Loading notifications...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-serif font-bold text-[#571414]">Notifications</h1>
            <p className="text-sm text-[#771d1d]">
              {filteredNotifications.length} of {notifications.length} notifications • {unreadCount} unread
            </p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="px-4 py-2 bg-[#771d1d] text-white rounded-lg hover:bg-[#571414] transition-colors disabled:opacity-50"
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

        {/* Search and Filter Bar */}
        <div className="bg-gradient-to-r from-white to-[#fdf7f7] p-6 rounded-xl shadow-lg border border-[#fbd5d5]">
          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-[#771d1d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="🔍 Search notifications by title, message, case number, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-12 py-3 border-2 border-[#fbd5d5] rounded-xl bg-white focus:ring-2 focus:ring-[#771d1d] focus:border-[#771d1d] transition-all duration-200 text-sm placeholder-gray-500 shadow-sm"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#771d1d] hover:text-[#571414] transition-colors"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Date Range Filter */}
              <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-[#fbd5d5] shadow-sm">
                <span className="text-xs font-medium text-[#771d1d] whitespace-nowrap">📅 Date Range:</span>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                  className="px-2 py-1 border border-[#fbd5d5] rounded focus:ring-1 focus:ring-[#771d1d] focus:border-[#771d1d] text-xs min-w-[120px]"
                  title="From Date"
                />
                <span className="text-[#771d1d]">to</span>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                  className="px-2 py-1 border border-[#fbd5d5] rounded focus:ring-1 focus:ring-[#771d1d] focus:border-[#771d1d] text-xs min-w-[120px]"
                  title="To Date"
                />
              </div>

              {/* Report Generator */}
              <div className="relative group">
                <button className="px-4 py-2 bg-gradient-to-r from-[#065f46] to-[#047857] text-white rounded-lg hover:from-[#047857] hover:to-[#065f46] transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg transform hover:scale-105">
                  📊 Reports
                  <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-[#fbd5d5] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-20 overflow-hidden">
                  <div className="py-2">
                    <button
                      onClick={() => {
                        const btn = event.target.closest('button');
                        btn.style.opacity = '0.5';
                        btn.style.pointerEvents = 'none';
                        const originalText = btn.querySelector('.font-medium').textContent;
                        btn.querySelector('.font-medium').textContent = 'Generating PDF...';
                        
                        generatePDFReport().finally(() => {
                          setTimeout(() => {
                            btn.style.opacity = '1';
                            btn.style.pointerEvents = 'auto';
                            btn.querySelector('.font-medium').textContent = originalText;
                          }, 1000);
                        });
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-[#fde8e8] hover:to-[#fdf2f2] transition-all duration-200 flex items-center gap-3 border-b border-[#fbd5d5] last:border-b-0"
                    >
                      <span className="text-red-600">📄</span>
                      <div>
                        <div className="font-medium text-[#571414]">Export to PDF</div>
                        <div className="text-xs text-gray-500">Professional report with tables</div>
                      </div>
                    </button>
                    <button
                      onClick={generateCSVReport}
                      className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-[#fde8e8] hover:to-[#fdf2f2] transition-all duration-200 flex items-center gap-3 border-b border-[#fbd5d5] last:border-b-0"
                    >
                      <span className="text-green-600">📊</span>
                      <div>
                        <div className="font-medium text-[#571414]">Export to CSV</div>
                        <div className="text-xs text-gray-500">Spreadsheet compatible</div>
                      </div>
                    </button>
                    <button
                      onClick={generateJSONReport}
                      className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-[#fde8e8] hover:to-[#fdf2f2] transition-all duration-200 flex items-center gap-3 border-b border-[#fbd5d5] last:border-b-0"
                    >
                      <span className="text-blue-600">📋</span>
                      <div>
                        <div className="font-medium text-[#571414]">Export to JSON</div>
                        <div className="text-xs text-gray-500">Raw data format</div>
                      </div>
                    </button>
                    <button
                      onClick={generateSummaryReport}
                      className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-[#fde8e8] hover:to-[#fdf2f2] transition-all duration-200 flex items-center gap-3"
                    >
                      <span className="text-purple-600">📈</span>
                      <div>
                        <div className="font-medium text-[#571414]">Summary Report</div>
                        <div className="text-xs text-gray-500">Analytics overview</div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              {(searchTerm || dateRange.start || dateRange.end || filter !== "all") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setDateRange({ start: "", end: "" });
                    setFilter("all");
                  }}
                  className="px-4 py-2 text-[#771d1d] border-2 border-[#771d1d] rounded-lg hover:bg-[#771d1d] hover:text-white transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md"
                  title="Clear all filters and search"
                >
                  🗑️ Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600 text-sm">
            <strong>Error:</strong> {error}
          </p>
          <button 
            onClick={loadNotifications}
            className="mt-2 text-sm text-red-600 underline hover:no-underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="flex space-x-3 overflow-x-auto pb-2">
        {["all", "case_update", "hearing", "document", "payment", "general"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              filter === type
                ? "bg-[#771d1d] text-white"
                : "bg-[#fde8e8] text-[#771d1d] hover:bg-[#fbd5d5]"
            }`}
          >
            {type === "case_update" ? "Case Update" : type.charAt(0).toUpperCase() + type.slice(1)}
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#771d1d] mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                >
                  <option value="case_update">Case Update</option>
                  <option value="hearing">Hearing</option>
                  <option value="document">Document</option>
                  <option value="payment">Payment</option>
                  <option value="general">General</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#771d1d] mb-1">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                  className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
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
                key={notification._id} 
                className={`p-5 transition-colors ${notification.status === 'read' ? 'bg-white' : 'bg-[#fdf7f7]'}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-start space-x-3">
                    <div className={`mt-1 w-3 h-3 rounded-full ${notification.status === 'read' ? 'bg-[#fbd5d5]' : 'bg-[#981b1b]'}`}></div>
                    <div>
                      <div className="flex items-center space-x-2 flex-wrap">
                        <h3 className="font-semibold text-[#571414]">{notification.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          notification.type === 'case_update' ? 'bg-[#fde8e8] text-[#981b1b]' :
                          notification.type === 'hearing' ? 'bg-[#fdf2f2] text-[#c15858]' :
                          notification.type === 'document' ? 'bg-[#fef6e6] text-[#d97706]' :
                          notification.type === 'payment' ? 'bg-[#f0f9ff] text-[#0369a1]' :
                          'bg-[#e6f4ff] text-[#1a56db]'
                        }`}>
                          {notification.type.replace('_', ' ')}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          notification.priority === 'urgent' ? 'bg-[#fef2f2] text-[#dc2626]' :
                          notification.priority === 'high' ? 'bg-[#fef3c7] text-[#d97706]' :
                          notification.priority === 'medium' ? 'bg-[#dbeafe] text-[#2563eb]' :
                          'bg-[#f3f4f6] text-[#6b7280]'
                        }`}>
                          {notification.priority}
                        </span>
                      </div>
                      <p className="text-[#771d1d] mt-1">{notification.message}</p>
                      <div className="flex items-center space-x-4 text-xs text-[#c15858] mt-2">
                        <span>{notification.timeAgo || new Date(notification.createdAt).toLocaleDateString()}</span>
                        {notification.caseNumber && <span>Case: {notification.caseNumber}</span>}
                        {notification.recipientEmail && <span>To: {notification.recipientEmail}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleReadStatus(notification._id)}
                      className="p-2 text-[#771d1d] hover:bg-[#fde8e8] rounded-lg transition-colors"
                      title={notification.status === 'read' ? "Mark as unread" : "Mark as read"}
                    >
                      {notification.status === 'read' ? '👁️' : '✅'}
                    </button>
                    <button
                      onClick={() => handleEdit(notification)}
                      className="p-2 text-[#771d1d] hover:bg-[#fde8e8] rounded-lg transition-colors"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(notification._id)}
                      className="p-2 text-[#771d1d] hover:bg-[#fde8e8] rounded-lg transition-colors"
                      title="Delete"
                    >
                      🗑️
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