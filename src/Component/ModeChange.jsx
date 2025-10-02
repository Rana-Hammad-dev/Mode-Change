import React, { useState } from 'react'
import './ModeChange.css'

const ModeChange = () => {
    const [mode, setmode] = useState(false)
    function ModeChanger() {
        setmode(!mode)
    }

    return (
        <div className={ mode ? 'darkmode' : 'lightMode'}>
            <button onClick={ModeChanger}>Dark/Light</button>
        </div>
    )
}

export default ModeChange
