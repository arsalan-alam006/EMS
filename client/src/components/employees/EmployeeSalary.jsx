import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Calendar, TrendingUp, Download } from 'lucide-react';
import api from '../../utils/api';

const EmployeeSalary = () => {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSalaries();
  }, []);

  const fetchSalaries = async () => {
    try {
      const res = await api.get('/salary');
      setSalaries(res.data);
    } catch (error) {
      console.error('Error fetching salaries:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-800">My Salary</h1>
        <p className="text-gray-600 mt-1">View your salary history and details</p>
      </motion.div>

      {/* Latest Salary Card */}
      {salaries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl shadow-lg p-8 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-teal-100 mb-2">Latest Salary</p>
              <h2 className="text-4xl font-bold">${salaries[0].netSalary}</h2>
              <p className="text-teal-100 mt-2">{salaries[0].month} {salaries[0].year}</p>
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-xl">
              <DollarSign className="w-12 h-12" />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 pt-6 border-t border-white border-opacity-20">
            <div>
              <p className="text-teal-100 text-sm">Basic Salary</p>
              <p className="font-bold text-lg">${salaries[0].basicSalary}</p>
            </div>
            <div>
              <p className="text-teal-100 text-sm">Allowances</p>
              <p className="font-bold text-lg">+${salaries[0].allowances}</p>
            </div>
            <div>
              <p className="text-teal-100 text-sm">Deductions</p>
              <p className="font-bold text-lg">-${salaries[0].deductions}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Salary History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
      >
        <h3 className="text-lg font-bold text-gray-800 mb-4">Salary History</h3>
        <div className="overflow-x-auto">
          {salaries.length > 0 ? (
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Period</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Basic</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Allowances</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Deductions</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Net Salary</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Pay Date</th>
                </tr>
              </thead>
              <tbody>
                {salaries.map((salary) => (
                  <tr key={salary._id} className="border-t border-gray-200">
                    <td className="px-4 py-3">{salary.month} {salary.year}</td>
                    <td className="px-4 py-3">${salary.basicSalary}</td>
                    <td className="px-4 py-3 text-green-600">+${salary.allowances}</td>
                    <td className="px-4 py-3 text-red-600">-${salary.deductions}</td>
                    <td className="px-4 py-3 font-bold">${salary.netSalary}</td>
                    <td className="px-4 py-3">{new Date(salary.payDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12">
              <DollarSign className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No salary records available</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default EmployeeSalary;