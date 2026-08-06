import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../axios/axios';
import "../styles/Register.css"

function Register() {
    const navigate = useNavigate();
    const [error, setError] = useState("")
    const [pass, setPass] = useState("")
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        password2: ""
    })

    function change(e){
        const {name, value} = e.target;
        setForm({...form, [name]: value})
    }

    async function createUser() {
        setError("")
        setPass("")
        if (form.password.length < 8) {
            setPass("Пароль должен быть не менее 8 символов")
            return
        }
        if(form.password !== form.password2){
            setError("Пароли не совпадают")
            return
        }

        setLoading(true)
        try {
            const res = await apiClient.post('/auth/register/', form)
            const token = res?.data?.token || res?.data?.access || res?.data?.accessToken
            if (token) {
                localStorage.setItem('token', token)
                window.dispatchEvent(new Event('authChanged'))
                alert("Регистрация прошла успешно")
                navigate('/')
                return
            }
            alert("Регистрация прошла успешно. ")
            navigate('/login')
        } catch (error) {
            console.log(error, "Ошибка регистрации");
            setError("Ошибка регистрации, ")
        } finally {
            setLoading(false)
        }
    }
  return (
    <div>
        {error && <h4>{error}</h4>}
        {pass && <h4>{pass}</h4>}
        <div className="form">
            <input onChange={change} value={form.username} type="text" name='username' placeholder='Username' />
            <input onChange={change} value={form.email} type="text" name='email' placeholder='Email' />
            <input onChange={change} value={form.password} type="password" name='password' placeholder='Password' />
            <input onChange={change} value={form.password2} type="password" name='password2' placeholder='Confirm Password' />
            <button onClick={createUser}>{loading ? <span className="loader"></span> : "Register"}</button>
        </div>
    </div>
  )
}

export default Register