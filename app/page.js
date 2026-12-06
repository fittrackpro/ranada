'use client';
import { useState, useEffect } from 'react';

const RESTAURANT_NAME = 'Hotel Ranada Shikrapur';
const GOOGLE_REVIEW_LINK =
  'https://search.google.com/local/writereview?placeid=ChIJm99yFADXwjsRhugEmHCq9x0'; // <-- Apna Place ID

const FACE_MAP = {
  1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 3, 6, 2, 5, 8]
};

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);

const UtensilsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
    <path d="M7 2v20" />
    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
  </svg>
);

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

export default function Home() {
  const [screen, setScreen] = useState('loading');
  const [deviceId, setDeviceId] = useState('');
  const [toast, setToast] = useState('');
  const [overall, setOverall] = useState(0);
  const [food, setFood] = useState(null);
  const [staff, setStaff] = useState(null);
  const [clean, setClean] = useState(null);
  const [ambience, setAmbience] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [review, setReview] = useState('');
  const [copied, setCopied] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [coupon, setCoupon] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 1900);
  };

  const copyToClipboard = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast('Copied!'));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Copied!');
    }
  };

  useEffect(() => {
    const init = async () => {
      let id = localStorage.getItem('rr_device_id');
      let isNewUser = false;

      if (!id) {
        id = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('rr_device_id', id);
        isNewUser = true;
      }
      setDeviceId(id);

      if (isNewUser) {
        setScreen('feedback');
      } else {
        const cachedStatus = localStorage.getItem('rr_status');
        const cachedReview = localStorage.getItem('rr_review');
        const cachedCoupon = localStorage.getItem('rr_coupon');

        if (cachedStatus === 'dice_rolled' && cachedCoupon) {
          setCoupon(JSON.parse(cachedCoupon));
          setScreen('coupon');
        } else if (cachedStatus === 'google_clicked') {
          setScreen('diceReady');
        } else if (cachedStatus === 'copied' && cachedReview) {
          setReview(cachedReview);
          setCopied(true);
          setScreen('review');
        } else if (cachedStatus === 'review_generated' && cachedReview) {
          setReview(cachedReview);
          setScreen('review');
        }
      }

      try {
        const res = await fetch('/api/status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ device_id: id })
        });
        const data = await res.json();

        if (data.status === 'new') {
          setScreen('feedback');
          localStorage.setItem('rr_status', 'new');
        } else if (data.status === 'review_generated') {
          setReview(data.review);
          localStorage.setItem('rr_review', data.review);
          localStorage.setItem('rr_status', 'review_generated');
          setScreen('review');
        } else if (data.status === 'review_copied') {
          setReview(data.review);
          setCopied(true);
          localStorage.setItem('rr_review', data.review);
          localStorage.setItem('rr_status', 'copied');
          setScreen('review');
        } else if (data.status === 'google_clicked') {
          localStorage.setItem('rr_status', 'google_clicked');
          setScreen('diceReady');
        } else if (data.status === 'dice_rolled') {
          const couponData = {
            code: data.couponCode, discount: data.diceResult,
            expiresAt: data.couponExpiresAt, expired: data.expired
          };
          setCoupon(couponData);
          localStorage.setItem('rr_coupon', JSON.stringify(couponData));
          localStorage.setItem('rr_status', 'dice_rolled');
          setScreen('coupon');
        }
      } catch (e) {
        console.error(e);
        if (isNewUser) setScreen('feedback');
      }
    };
    init();
  }, []);

  const handleGetReview = async () => {
    if (!overall) return showToast('Please choose a rating');
    if (!food) return showToast('Please rate Food Quality');
    if (!staff) return showToast('Please rate Staff Behaviour');
    if (!clean) return showToast('Please rate Cleanliness');
    if (!ambience) return showToast('Please rate Ambience');

    setGenerating(true);
    try {
      const res = await fetch('/api/generate-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ device_id: deviceId, overall, food, staff, clean, ambience })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      setReview(data.review);
      localStorage.setItem('rr_review', data.review);
      localStorage.setItem('rr_status', 'review_generated');
      setScreen('review');
    } catch (e) {
      showToast('Something went wrong, try again');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopyReview = async () => {
    copyToClipboard(review);
    setCopied(true);
    localStorage.setItem('rr_status', 'copied');
    try {
      await fetch('/api/update-state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ device_id: deviceId, status: 'copied' })
      });
    } catch {}
  };

  const handleGoogleClick = () => {
    window.open(GOOGLE_REVIEW_LINK, '_blank');
    localStorage.setItem('rr_status', 'google_clicked');
    fetch('/api/update-state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ device_id: deviceId, status: 'google_clicked' })
    }).catch(() => {});
    setScreen('diceReady');
  };

  const updateDieDots = (v) => {
    const dots = FACE_MAP[v] || [];
    document.querySelectorAll('#die .dot').forEach((d, i) => {
      d.classList.toggle('active', dots.includes(i));
    });
  };

  const handleRollDice = async () => {
    if (rolling) return;
    setRolling(true);
    const die = document.getElementById('die');
    const wrap = document.getElementById('die-wrap');
    die.classList.add('rolling');
    wrap.classList.add('rolling');
    let ticks = 0;
    const spin = setInterval(() => {
      updateDieDots(Math.floor(Math.random() * 6) + 1);
      ticks++;
      if (ticks >= 16) {
        clearInterval(spin);
        finishRoll();
      }
    }, 75);
  };

  const finishRoll = async () => {
    try {
      const res = await fetch('/api/roll-dice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ device_id: deviceId })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      updateDieDots(data.diceResult);
      document.getElementById('die').classList.remove('rolling');
      document.getElementById('die-wrap').classList.remove('rolling');
      
      setTimeout(() => {
        const couponData = {
          code: data.couponCode, discount: data.diceResult,
          expiresAt: data.couponExpiresAt, expired: data.expired
        };
        setCoupon(couponData);
        localStorage.setItem('rr_coupon', JSON.stringify(couponData));
        localStorage.setItem('rr_status', 'dice_rolled');
        setScreen('coupon');
        setRolling(false);
      }, 400);
    } catch (e) {
      showToast('Something went wrong');
      document.getElementById('die').classList.remove('rolling');
      document.getElementById('die-wrap').classList.remove('rolling');
      setRolling(false);
    }
  };

  const copyCoupon = () => {
    if (coupon?.code) copyToClipboard(coupon.code);
  };

  const formatDate = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  const categories = [
    { key: 'food', label: 'Food Quality', value: food, setter: setFood },
    { key: 'staff', label: 'Staff Behaviour', value: staff, setter: setStaff },
    { key: 'clean', label: 'Cleanliness', value: clean, setter: setClean },
    { key: 'ambience', label: 'Ambience', value: ambience, setter: setAmbience }
  ];

  return (
    <div className="wrap">
      <div className="brand">
        <div className="brand-icon">
          <UtensilsIcon />
        </div>
        <h1>{RESTAURANT_NAME}</h1>
        <p>Feedback &amp; Rewards</p>
      </div>

      {/* LOADING */}
      <section className={`screen ${screen === 'loading' ? 'active' : ''}`}>
        <div className="card"><div className="loading">Loading...</div></div>
      </section>

      {/* FEEDBACK */}
      <section className={`screen ${screen === 'feedback' ? 'active' : ''}`}>
        <div className="card">
          <h2>How was your visit?</h2>
          <div className="sub">Rate your experience to help us improve</div>

          <div className="stars">
            {[1, 2, 3, 4, 5].map((v) => (
              <span key={v} className={`star ${v <= overall ? 'on' : ''}`} onClick={() => setOverall(v)}>
                <StarIcon />
              </span>
            ))}
          </div>
          <div className={`rating-label ${overall > 0 ? 'show' : ''}`}>
            {overall === 1 && 'Very poor'}
            {overall === 2 && 'Poor'}
            {overall === 3 && 'Okay'}
            {overall === 4 && 'Good'}
            {overall === 5 && 'Excellent!'}
          </div>

          {categories.map((c) => (
            <div className="cat-row" key={c.key}>
              <div className="cat-header">
                <span className="cat-title">{c.label}</span>
              </div>
              <div className="opts">
                {['good', 'average', 'bad'].map((opt) => (
                  <div
                    key={opt}
                    className={`opt ${c.value === opt ? 'sel' : ''}`}
                    onClick={() => c.setter(opt)}
                  >
                    {opt === 'good' ? 'Good' : opt === 'average' ? 'Average' : 'Bad'}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <button className="btn btn-gold" onClick={handleGetReview} disabled={generating}>
            {generating ? 'Generating...' : 'Get My Review'}
          </button>
        </div>
      </section>

      {/* REVIEW */}
      <section className={`screen ${screen === 'review' ? 'active' : ''}`}>
        <div className="card">
          <h2>Your Review</h2>
          <div className="sub">Custom made for you</div>

          <div className="edit-hint">
            <CopyIcon />
            <span>Copy this review and paste it on Google Maps</span>
          </div>

          <textarea className="review-box" value={review} readOnly />

          <button className="btn btn-gold" onClick={handleCopyReview}>
            {copied ? 'Copied!' : 'Copy Review'}
          </button>
          <button className="btn btn-outline" onClick={handleGoogleClick} disabled={!copied}>
            Go to Google Maps
          </button>
        </div>
      </section>

      {/* DICE READY */}
      <section className={`screen ${screen === 'diceReady' ? 'active' : ''}`}>
        <div className="card">
          <h2>Thank you!</h2>
          <div className="sub">Now try your luck and win a reward</div>
          <button className="btn btn-gold" onClick={() => setScreen('dice')}>
            Try Your Luck
          </button>
        </div>
      </section>

      {/* DICE */}
      <section className={`screen ${screen === 'dice' ? 'active' : ''}`}>
        <div className="card">
          <h2>Lucky Dice</h2>
          <div className="sub">Roll the dice and win your discount</div>

          <div className="dice-stage">
            <div className="die-wrap" id="die-wrap">
              <div className="die" id="die">
                {[...Array(9)].map((_, i) => <span key={i} className="dot" />)}
              </div>
            </div>
          </div>

          <button className="btn btn-gold" onClick={handleRollDice} disabled={rolling}>
            {rolling ? 'Rolling...' : 'Roll the Dice'}
          </button>
        </div>
      </section>

      {/* COUPON */}
      <section className={`screen ${screen === 'coupon' ? 'active' : ''}`}>
        <div className="card">
          <h2>{coupon?.expired ? 'Coupon Expired' : 'Congratulations!'}</h2>
          <div className="sub">
            {coupon?.expired ? 'This coupon is no longer valid' : 'You won an exclusive discount'}
          </div>

          <div className={`coupon ${coupon?.expired ? 'expired' : ''}`}>
            <div className="pct">
              {coupon?.discount ?? 0}<small>%</small>
            </div>
            <div className="lbl">{coupon?.expired ? 'Expired' : 'OFF'}</div>
            {!coupon?.expired && coupon?.code && (
              <div className="code">{coupon.code}</div>
            )}
            <div className="valid">
              {coupon?.expired
                ? `Expired on ${formatDate(coupon?.expiresAt)}`
                : `Valid till ${formatDate(coupon?.expiresAt)}`}
            </div>
          </div>

          {!coupon?.expired && coupon?.code && (
            <button className="btn btn-gold" onClick={copyCoupon}>
              Copy Coupon Code
            </button>
          )}

          <div className="divider">what next?</div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', textAlign: 'center', lineHeight: 1.6 }}>
            {coupon?.expired
              ? 'Thank you for your feedback!'
              : 'Show this coupon at the restaurant to redeem'}
          </p>
        </div>
      </section>

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </div>
  );
}