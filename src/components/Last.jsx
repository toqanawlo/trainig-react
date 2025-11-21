import React, { useContext } from 'react'
import { usernameContext } from '../App'
function Last() {
    const user=useContext(usernameContext);
  return (
    <div>
      <h1>hello {user}</h1>
    </div>
  )
}

export default Last
