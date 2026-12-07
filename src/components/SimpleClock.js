import React, { useContext } from 'react'
import { AppContext } from '../AppContext';

export default function SimpleClock({ minimal = false }) {

    const { todaysDate, hijriDate, vakits, currentVakit, nextVakit,
        displayTime, elapsed, showElapsed, nextText, dim, clockOpacity } = useContext(AppContext)

    return (
        <div id="simpleClock" className={(dim === 1 ? 'dim' : '') + (minimal ? ' minimal' : '')} style={{ opacity: clockOpacity }}>

            {dim !== 1 &&
                <div className="sc-dates">{todaysDate} <span className="sc-dot">·</span> {hijriDate}</div>}

            <div className="sc-time">{displayTime}</div>

            {minimal
                ? <div className="sc-pair">
                    {showElapsed &&
                        <div className="sc-pair-item">
                            <div className="sc-next-label">Elapsed</div>
                            <div className="sc-next">{elapsed}</div>
                        </div>}
                    <div className="sc-pair-item">
                        <div className="sc-next-label">{nextVakit.name} in</div>
                        <div className="sc-next">{nextText}</div>
                    </div>
                </div>
                : <div className="sc-remaining">
                    <div className="sc-next-label">Elapsed {elapsed} <span className="sc-dot">·</span> {nextVakit.name} in</div>
                    <div className="sc-next">{nextText}</div>
                </div>}

            {dim !== 1 && !minimal &&
                <div className="sc-vakits">
                    {vakits.map(v => (
                        <div key={v.name}
                            className={'sc-vakit-item' + (v.name === currentVakit.name ? ' current' : '')}
                            style={{ borderTopColor: v.name === currentVakit.name ? v.color : 'transparent' }}>
                            <div className="sc-vakit-name">{v.name}</div>
                            <div className="sc-vakit-time">{v.displayTime}</div>
                        </div>
                    ))}
                </div>}

        </div>
    )
}
