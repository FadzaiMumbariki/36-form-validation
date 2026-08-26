import React, { useState } from 'react';
import { validateForm } from '../utils/validation';

export default function ValidatedForm({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    title: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = validateForm(formData);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (onSubmitSuccess) onSubmitSuccess(formData);
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
      <h3 className="text-xl font-bold text-white">Merchant Application Form</h3>
      
      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Business Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border ${errors.title ? 'border-red-500' : 'border-slate-800'} text-white text-sm`}
          placeholder="Fadzai Agritech Supplies"
        />
        {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border ${errors.email ? 'border-red-500' : 'border-slate-800'} text-white text-sm`}
          placeholder="merchant@kuvakahub.co.zw"
        />
        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border ${errors.password ? 'border-red-500' : 'border-slate-800'} text-white text-sm`}
          placeholder="Min 8 chars, Upper, Lower, Number"
        />
        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border ${errors.confirmPassword ? 'border-red-500' : 'border-slate-800'} text-white text-sm`}
          placeholder="Re-enter password"
        />
        {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition"
      >
        {isSubmitting ? 'Validating...' : 'Submit Validated Application'}
      </button>
    </form>
  );
}
