import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, AlertTriangle, CheckCircle, Activity, User, Building2, Calendar, DollarSign, BarChart3 } from 'lucide-react';
import { useEmployee } from '../../context/EmployeeContext';
import { getAttritionPrediction } from '../../utils/attritionService';

const AttritionPanel = () => {
  const { employees, fetchEmployees } = useEmployee();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.position?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEmployeeSelect = async (employee) => {
    setSelectedEmployee(employee);
    setLoading(true);
    
    setTimeout(() => {
      const predictionData = getAttritionPrediction(employee);
      setPrediction(predictionData);
      setLoading(false);
    }, 800);
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'high':
        return <AlertTriangle className="w-6 h-6" />;
      case 'medium':
        return <Activity className="w-6 h-6" />;
      case 'low':
        return <CheckCircle className="w-6 h-6" />;
      default:
        return <TrendingUp className="w-6 h-6" />;
    }
  };

  const FactorCard = ({ factor }) => (
    <div className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">{factor.name}</span>
        <span className={`text-sm font-bold ${
          factor.impact === 'positive' ? 'text-green-600' : 'text-red-600'
        }`}>
          {factor.impact === 'positive' ? '+' : '-'}{factor.score}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${
            factor.impact === 'positive' ? 'bg-green-500' : 'bg-red-500'
          }`}
          style={{ width: `${factor.score}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-2">{factor.description}</p>
    </div>
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-2">
          <div className="bg-teal-100 p-3 rounded-xl">
            <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-teal-600" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">Employee Attrition Prediction</h1>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-1">
              AI-powered analysis to predict employee turnover risk
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-xl p-4 sm:p-6">
        <div className="flex items-start gap-3">
          <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-teal-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-sm sm:text-base text-teal-900 mb-1">About Attrition Prediction</h3>
            <p className="text-xs sm:text-sm text-teal-800">
              Our ML model analyzes various factors including work duration, salary satisfaction, 
              department performance, and engagement metrics to predict the likelihood of an employee leaving.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 bg-white rounded-xl shadow-md p-4 sm:p-6 border border-gray-100">
          <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-4">Select Employee</h2>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
            <input type="text" placeholder="Search employees..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 sm:pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-2 max-h-[400px] sm:max-h-[500px] overflow-y-auto thin-scrollbar">
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => (
                <button key={emp._id} onClick={() => handleEmployeeSelect(emp)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedEmployee?._id === emp._id
                      ? 'border-teal-500 bg-teal-50'
                      : 'border-gray-200 hover:border-teal-300 hover:bg-gray-50'
                  }`}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base flex-shrink-0">
                      {emp.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm sm:text-base text-gray-800 truncate">{emp.name}</p>
                      <p className="text-xs text-gray-600 truncate">{emp.position}</p>
                      <p className="text-xs text-gray-500 truncate">{emp.department?.name}</p>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <User className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-xs sm:text-sm">No employees found</p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-4 sm:space-y-6">
          {!selectedEmployee ? (
            <div className="bg-white rounded-xl shadow-md p-8 sm:p-12 border border-gray-100 text-center">
              <Activity className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">No Employee Selected</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Select an employee from the list to view their attrition prediction
              </p>
            </div>
          ) : loading ? (
            <div className="bg-white rounded-xl shadow-md p-8 sm:p-12 border border-gray-100 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
                <p className="text-sm sm:text-base text-gray-600">Analyzing employee data...</p>
              </div>
            </div>
          ) : prediction ? (
            <>
              <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 border border-gray-100">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-2xl flex-shrink-0">
                      {selectedEmployee.name.charAt(0)}
                    </div>
                    <div className="flex-1 sm:flex-initial">
                      <h2 className="text-lg sm:text-xl font-bold text-gray-800">{selectedEmployee.name}</h2>
                      <p className="text-xs sm:text-sm text-gray-600">{selectedEmployee.position}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 w-full sm:w-auto sm:ml-auto text-xs">
                    <span className="text-gray-500 flex items-center gap-1">
                      <Building2 className="w-3 h-3" />
                      {selectedEmployee.department?.name}
                    </span>
                    <span className="text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(selectedEmployee.joinDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                    <span className="text-gray-500 flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      ${selectedEmployee.salary.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className={`rounded-xl shadow-lg p-4 sm:p-6 border-2 ${getRiskColor(prediction.riskLevel)}`}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    {getRiskIcon(prediction.riskLevel)}
                    <div>
                      <h3 className="text-base sm:text-lg font-bold">Attrition Risk: {prediction.riskLevel.toUpperCase()}</h3>
                      <p className="text-xs sm:text-sm opacity-80">{prediction.riskDescription}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl sm:text-3xl font-bold">{prediction.probability}%</div>
                    <div className="text-xs opacity-80">Probability</div>
                  </div>
                </div>

                <div className="w-full bg-white bg-opacity-50 rounded-full h-2 sm:h-3">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${prediction.probability}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-2 sm:h-3 rounded-full ${
                      prediction.riskLevel === 'high' ? 'bg-red-600' :
                      prediction.riskLevel === 'medium' ? 'bg-amber-600' : 'bg-green-600'
                    }`}
                  />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 border border-gray-100">
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600" />
                  Contributing Factors
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {prediction.factors.map((factor, index) => (
                    <FactorCard key={index} factor={factor} />
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl shadow-md p-4 sm:p-6 border border-teal-200">
                <h3 className="text-base sm:text-lg font-bold text-teal-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  Retention Recommendations
                </h3>
                <ul className="space-y-2">
                  {prediction.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-teal-800">
                      <span className="text-teal-600 font-bold mt-0.5">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : null}
        </motion.div>
      </div>
    </div>
  );
};

export default AttritionPanel;