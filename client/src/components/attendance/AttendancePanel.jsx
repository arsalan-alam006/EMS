import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, UserCheck, Clock } from 'lucide-react';
import api from '../../utils/api';

const AttendancePanel = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const markAttendance = async (employeeId, status) => {
    try {
      await api.post('/attendance', {
        employee: employeeId,
        date: selectedDate,
        status,
        checkIn: new Date().toLocaleTimeString()
      });
      setAttendance({ ...attendance, [employeeId]: status });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to mark attendance');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Mark Attendance</h1>
        <p className="text-gray-600 mt-1">Track daily employee attendance</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <div className="flex items-center gap-4 mb-6">
          <Calendar className="w-6 h-6 text-teal-600" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="space-y-3">
          {employees.map((emp) => (
            <div key={emp._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                  {emp.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{emp.name}</p>
                  <p className="text-sm text-gray-600">{emp.department?.name}</p>
                </div>
              </div>

              <div className="flex gap-2">
                {['present', 'absent', 'half-day', 'late'].map((status) => (
                  <button
                    key={status}
                    onClick={() => markAttendance(emp._id, status)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                      attendance[emp._id] === status
                        ? 'bg-teal-600 text-white'
                        : 'bg-white border border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttendancePanel;