// SeatReservation.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

// 좌석 초기 상태 (좌표값 없이 순서 기반 그리드 배치)
const initialSeats = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  seatNumber: `${String.fromCharCode(65 + Math.floor(i / 5))}${(i % 5) + 1}`, // A1~A5, B1~B5, C1~C5
  reserved: false,
}));

const RESERVE_SECONDS = 60;

export default function SeatReservation() {
  const [seats, setSeats] = useState(initialSeats);
  const [timers, setTimers] = useState(Array(initialSeats.length).fill(0));
  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [loginData, setLoginData] = useState({ id: '', password: '' });
  const [message, setMessage] = useState('');

  // 5초마다 타이머 감소, 0이 되면 좌석 자동 해제
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prevTimers) => {
        const updatedTimers = [...prevTimers];
        const updatedSeats = [...seats];

        for (let i = 0; i < updatedTimers.length; i++) {
          if (updatedTimers[i] > 0) {
            updatedTimers[i] -= 5;
            if (updatedTimers[i] <= 0) {
              updatedTimers[i] = 0;
              updatedSeats[i].reserved = false;
            }
          }
        }

        setSeats(updatedSeats);
        return updatedTimers;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [seats]);

  const handleSeatClick = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
    setMessage('');
  };

  const handleReserve = () => {
    axios
      .post('http://localhost:3001/login', loginData)
      .then(() => {
        const updatedSeats = [...seats];
        const updatedTimers = [...timers];

        updatedSeats[selectedIndex].reserved = true;
        updatedTimers[selectedIndex] = RESERVE_SECONDS;

        setSeats(updatedSeats);
        setTimers(updatedTimers);
        setShowModal(false);
        setLoginData({ id: '', password: '' });
      })
      .catch((err) => {
        setMessage(err.response?.data?.message || '서버 오류');
      });
  };

  const handleCancelReservation = () => {
    const updatedSeats = [...seats];
    const updatedTimers = [...timers];

    updatedSeats[selectedIndex].reserved = false;
    updatedTimers[selectedIndex] = 0;

    setSeats(updatedSeats);
    setTimers(updatedTimers);
    setShowModal(false);
  };

  const reservedCount = seats.filter((seat) => seat.reserved).length;
  const selectedSeat = selectedIndex !== null ? seats[selectedIndex] : null;

  const renderSeat = (seat, index) => {
    const timeLeft = timers[index];
    const timeRatio = timeLeft / RESERVE_SECONDS;

    return (
      <button
        key={seat.id}
        type="button"
        onClick={() => handleSeatClick(index)}
        className={`seat-card ${seat.reserved ? 'reserved' : ''}`}
      >
        <span className="seat-dot" />
        <span className="seat-number">{seat.seatNumber}</span>
        {seat.reserved && (
          <span className="seat-timer-bar" style={{ width: `${timeRatio * 100}%` }} />
        )}
      </button>
    );
  };

  return (
    <div className="seat-page">
      <div className="seat-header">
        <div className="seat-title-group">
          <p className="seat-eyebrow">Reading Room</p>
          <h2 className="seat-title">열람실 좌석 배치도</h2>
        </div>
        <div className="seat-count">
          빈 좌석 <strong>{seats.length - reservedCount}</strong> / {seats.length}
        </div>
      </div>

      <div className="seat-grid">
        {seats.slice(0, 10).map((seat, i) => renderSeat(seat, i))}
        <div className="aisle-gap" />
        {seats.slice(10).map((seat, i) => renderSeat(seat, i + 10))}
      </div>

      <div className="seat-legend">
        <span className="seat-legend-item">
          <span className="seat-legend-dot available" /> 이용 가능
        </span>
        <span className="seat-legend-item">
          <span className="seat-legend-dot reserved" /> 사용중
        </span>
      </div>

      {showModal && selectedSeat && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <p className="modal-eyebrow">Seat {selectedSeat.seatNumber}</p>
            <h3 className="modal-title">
              {selectedSeat.reserved ? '예약 취소하기' : '좌석 예약하기'}
            </h3>

            {!selectedSeat.reserved && (
              <>
                <input
                  type="text"
                  placeholder="학생 ID"
                  value={loginData.id}
                  onChange={(e) => setLoginData({ ...loginData, id: e.target.value })}
                  className="modal-input"
                />
                <input
                  type="password"
                  placeholder="비밀번호"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="modal-input"
                />
              </>
            )}

            <button
              type="button"
              onClick={selectedSeat.reserved ? handleCancelReservation : handleReserve}
              className={`modal-button ${selectedSeat.reserved ? 'danger' : ''}`}
            >
              {selectedSeat.reserved ? '취소하기' : '예약하기'}
            </button>

            {message && <p className="modal-message">{message}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
