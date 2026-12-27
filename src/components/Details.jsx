import { useState, useEffect } from 'react'

const Details = ({ info }) => {
  const [details, setDetails] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!info) {
      return
    }

    const fetchDetails = async () => {
      try {
        setLoading(true)
        setError(null)
        setDetails(null)

        const DETAILS_URL = `https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json`
        
        const response = await fetch(DETAILS_URL)
        
        if (!response.ok) {
          throw new Error('Не удалось загрузить данные пользователя')
        }
        
        const data = await response.json()
        setDetails(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [info?.id])

  if (!info) {
    return (
      <div className="details-container">
        <div className="details-empty">Выберите пользователя из списка</div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="details-container">
        <div className="loading">Загрузка данных...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="details-container">
        <div className="error">Ошибка: {error}</div>
      </div>
    )
  }

  if (!details) {
    return (
      <div className="details-container">
        <div className="loading">Загрузка данных...</div>
      </div>
    )
  }

  return (
    <div className="details-container">
      <div className="user-details">
        <h2>{details.name}</h2>
        {details.avatar && (
          <img src={details.avatar} alt={details.name} className="avatar" />
        )}
        {details.details && (
          <div className="detail-info">
            <div className="detail-item">
              <span className="detail-label">Город:</span>
              <span className="detail-value">{details.details.city}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Компания:</span>
              <span className="detail-value">{details.details.company}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Должность:</span>
              <span className="detail-value">{details.details.position}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Details