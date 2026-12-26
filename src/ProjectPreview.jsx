import { useState } from 'react'

function Options({ label, items, selected, onSelect }) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {items.map((item, i) => (
        <button key={item} type="button" aria-pressed={selected === i} onClick={() => onSelect(i)}>
          {item}
        </button>
      ))}
    </div>
  )
}

export function Insurance() {
  const [filter, setFilter] = useState(0)
  const policies = [
    ['AS', 'A. Sharma', '₹12,400', 'Due'],
    ['RK', 'R. Kumar', '₹8,200', 'Paid'],
    ['PM', 'P. Mehta', '₹6,800', 'Due'],
  ]
  const labels = ['All', 'Due', 'Paid']
  return <>
    <div className="balance">Premiums outstanding<b>₹19,200</b>
      <svg viewBox="0 0 110 50" aria-hidden="true">
        <path d="M1 44L18 29 31 34 51 12 68 22 83 9 96 14 109 2V50H1Z" fill="#ffffff1c"/>
        <path d="M1 44L18 29 31 34 51 12 68 22 83 9 96 14 109 2" stroke="#8ffff4" fill="none" strokeWidth="3"/>
      </svg>
    </div>
    <Options label="Filter policies" items={labels} selected={filter} onSelect={setFilter}/>
    <div aria-live="polite">
      {policies.filter(row => !filter || row[3] === labels[filter]).map(([id,name,amount,state]) =>
        <div className="policy" key={id}><i>{id}</i>{name}<b>{amount}</b><small>{state}</small></div>
      )}
    </div>
  </>
}

export function Booking() {
  const [slot,setSlot] = useState(0)
  const times = ['5 PM','6 PM','7 PM']
  return <>
    <div className="pitch">
      <svg viewBox="0 0 240 80" aria-hidden="true" fill="none" stroke="#ffffffad">
        <path d="M4 4H236V76H4ZM120 4V76M4 16H38V64H4M236 16H202V64H236M4 28H17V52H4M236 28H223V52H236"/>
        <circle cx="120" cy="40" r="21"/><circle cx="120" cy="40" r="2" fill="white"/>
      </svg>
    </div>
    <strong>Five-a-side football</strong>
    <Options label="Select a start time" items={times} selected={slot} onSelect={setSlot}/>
    <div className="result" aria-live="polite">{times[slot]} – {slot+6} PM · ₹{[600,800,900][slot]} / hour</div>
  </>
}

export function Delivery() {
  const [stage,setStage] = useState(1)
  return <>
    <div className="route">
      <svg viewBox="0 0 260 105" aria-hidden="true">
        <path d="M0 24H260M0 74H260M64 0V105M174 0V105M223 0V105M0 84L111 0M100 105L260 35" stroke="white" strokeWidth="7"/>
        <path d="M27 74H64V24H174V74H223" stroke="#ec6728" strokeWidth="5" fill="none" strokeLinejoin="round"/>
        {[[27,74],[136,24],[223,74]].map(([x,y],i)=>
          <circle key={x} cx={x} cy={y} r={stage===i?10:5} fill={stage===i?'#272336':'#ec6728'} stroke="white" strokeWidth="3"/>
        )}
      </svg>
    </div>
    <strong aria-live="polite">{['Order collected','Arriving in 8 min','Order delivered'][stage]}</strong>
    <Options label="Preview delivery stage" items={['Pickup','On route','Delivered']} selected={stage} onSelect={setStage}/>
  </>
}

export function Exam() {
  const [answer,setAnswer] = useState(null)
  return <>
    <div className="exam-meta">Question 04 / 20 <b>28:42</b></div>
    <div className="progress-track" />
    <strong>Which language does Flutter use?</strong>
    <Options label="Select an answer" items={['Kotlin','Dart','Swift']} selected={answer} onSelect={setAnswer}/>
    <div aria-live="polite" className="result">{answer === null ? 'Select an answer' : answer === 1 ? 'Correct · Flutter uses Dart' : 'Try another answer'}</div>
  </>
}
