import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_BASE } from '../api'

const FormData = () => {
  const [data, setData] = useState([])
  const [status, setStatus] = useState('loading') // loading | ok | error
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('tok')
    axios
      .get(API_BASE + '/form/formdata', {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 60000,
      })
      .then((res) => {
        setData(Array.isArray(res.data.data) ? res.data.data : [])
        setStatus('ok')
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          // not logged in / token expired
          localStorage.removeItem('tok')
          navigate('/login')
        } else {
          setStatus('error')
        }
      })
  }, [navigate])

  return (
    <>
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 border-4">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm mt-10">
          <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            User Query Data
          </h2>
        </div>

        {status === 'loading' && <p className="text-center mt-6">Loading...</p>}
        {status === 'error' && (
          <p className="text-center mt-6">Could not load data. Please try again in a minute.</p>
        )}
        {status === 'ok' && data.length === 0 && <h1 className="text-center mt-6">No Data Found</h1>}

        {status === 'ok' && data.length > 0 && (
          <table className="table-auto">
            <thead className="border-4 border-orange-200 text-left">
              <tr>
                <th>firstName</th>
                <th>lastName</th>
                <th>Company</th>
                <th>Email</th>
                <th>phoneNumber</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={item._id || index}>
                  <td>{item.firstName}</td>
                  <td>{item.lastName}</td>
                  <td>{item.company}</td>
                  <td>{item.email}</td>
                  <td>{item.phoneNumber}</td>
                  <td>{item.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}

export default FormData
