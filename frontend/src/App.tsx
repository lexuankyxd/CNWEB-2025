import React, { useState } from 'react';
import axios from 'axios';
interface FormData {
  fullName: string;
  email: string;
  comment: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  submit?: string;
}

function App() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    comment: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string>('');

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');
    axios.post("http://localhost:3000/form/validate", formData).then(res => {
      const code = res.data.code;
      if(code == 0){
        setSuccessMessage('Bình luận của bạn đã được ghi nhận');
        setFormData({ fullName: '', email: '', comment: '' });
      } else {
        let err = {fullName: '', email: '', submit: ''};
        if ((code & 1) == 1)
          err.fullName = "Tên không hợp lệ";
        if ((code & 2) == 2)
          err.email = "Email không hợp lệ";
        setErrors(err);
      }

    }).catch(err => {
      console.log(err);
      setErrors({ submit: 'Có lỗi xảy ra ở phía server.' });
    })

  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl p-10 max-w-lg w-full shadow-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
          Gửi Bình Luận
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Chúng tôi rất muốn nghe ý kiến của bạn
        </p>

        {successMessage && (
          <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-6 border border-green-300">
            {successMessage}
          </div>
        )}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Họ tên <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 rounded-lg text-base outline-none transition-colors ${
                errors.fullName ? 'border-red-400' : 'border-gray-300 focus:border-purple-600'
              }`}
            />
            {errors.fullName && (
              <p className="text-red-600 text-sm mt-2">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 rounded-lg text-base outline-none transition-colorsbmit ${
                errors.email ? 'border-red-400' : 'border-gray-300 focus:border-purple-600'
              }`}
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-2">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Bình luận
            </label>
            <textarea
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              rows={5}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-base outline-none transition-colors focus:border-purple-600 resize-vertical"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-800 text-white py-4 rounded-lg text-base font-semibold cursor-pointer transition-all hover:shadow-xl hover:-translate-y-0.5 shadow-lg"
          >
            Gửi Bình Luận
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
