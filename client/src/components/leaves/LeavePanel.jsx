import React, { useState, useEffect } from 'react';
import { FileText, Check, X } from 'lucide-react';
import api from '../../utils/api';

const LeavePanel = () => {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await api.get('/leaves');
      setLeaves(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/leaves/${id}/status`, { status });
      fetchLeaves();
    } catch (error) {
      alert('Failed to update');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Leave Requests</h1>
        <p className="text-gray-600 mt-1">Manage employee leave requests</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        {leaves.length > 0 ? (
          <div className="space-y-4">
            {leaves.map((leave) => (
              <div key={leave._id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-800">{leave.employee?.name}</h3>
                      <span className="text-sm text-gray-600">• {leave.employee?.position}</span>
                    </div>
                    <p className="text-sm text-gray-600 capitalize mb-1">
                      <strong>Type:</strong> {leave.leaveType} Leave
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Duration:</strong> {new Date(leave.fromDate).toLocaleDateString()} - {new Date(leave.toDate).toLocaleDateString()}
                    </p>
                    <div className="bg-white p-3 rounded border border-gray-200">
                      <p className="text-sm text-gray-700">
                        <strong>Reason:</strong> {leave.reason}
                      </p>
                    </div>
                  </div>
                  <div className="ml-4">
                    {leave.status === 'pending' ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateStatus(leave._id, 'approved')}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition-colors"
                        >
                          <Check className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => updateStatus(leave._id, 'rejected')}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-colors"
                        >
                          <X className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        leave.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No leave requests found</p>
            <p className="text-gray-400 text-sm mt-2">Leave requests from employees will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeavePanel;