import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../axios/axios';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  function change(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  async function LoginFunc() {
    try {
      const res = await apiClient.post('/auth/login/', form)
      const token = res?.data?.token || res?.data?.access || res?.data?.accessToken;
      if (token) {
        localStorage.setItem('token', token)
        window.dispatchEvent(new Event('authChanged'))
      }
      alert('Вход выполнен')
      navigate('/')
    } catch (error) {
      alert("Ошибка входа")
      console.log(error, "Ошибка входа");
    }
  }

  return (
    <div>
      <div className="form">
        <input onChange={change} value={form.email} type="email" name='email' placeholder='Email' />
        <input onChange={change} value={form.password} type="password" name='password' placeholder='Password' />
        <button onClick={LoginFunc}>Login</button>
      </div>
    </div>
  )
}

export default Login