import { useState } from 'react'
import './App.css'

function App() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [popup, setPopup] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    
    setPopup(true)
  }

  function closePopup() {
    setPopup(false)
    setSubmitted(true)
  }

  const [hoverBtn, setHoverBtn] = useState(false);

  return (
    <>
      <div className={`container ${submitted ? "hide" : ""}`}>
        <h2>Hello new user</h2>
        <p className="sub">Please submit your name</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First Name"
          />

          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name"
          />

          <button 
            type="submit"
            className={hoverBtn ? "hover" : null}
            onMouseEnter={() => setHoverBtn(true)}
            onMouseLeave={() => setHoverBtn(false)}
          >Submit</button>
        </form>
      </div>

      <div className={`newContainer ${submitted ? "show" : ""}`}>
        <h2 id="newHeading">Welcome {firstName} {lastName}</h2>
      </div>

      <div id="popup" className={popup ? "show" : ""}>
        <p>Thank you for submitting {firstName} {lastName}</p>
        <span id="closeBtn" onClick={closePopup}>X</span>
      </div>
    </>
  )
}

export default App
