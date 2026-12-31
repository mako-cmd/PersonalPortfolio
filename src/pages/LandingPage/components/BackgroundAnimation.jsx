import { useEffect, useRef } from 'react'
import './BackgroundAnimation.css'

//Seconds for a wave to move through all of its shapes
const DURATION = 24

//Each wave morphs between three shapes. A shape is the height of the wave at
//seven points from left to right, on a 1536 x 900 canvas
const WAVES = [
  [
    [667, 593, 574, 588, 553, 394, 405],
    [722, 688, 657, 499, 523, 330, 372],
    [630, 613, 579, 569, 504, 437, 283]
  ],
  [
    [744, 615, 564, 516, 482, 480, 367],
    [745, 695, 660, 612, 489, 371, 334],
    [675, 709, 668, 604, 399, 372, 277]
  ],
  [
    [750, 721, 674, 548, 427, 375, 354],
    [696, 580, 546, 483, 443, 347, 316],
    [710, 666, 642, 506, 524, 348, 320]
  ],
  [
    [627, 602, 580, 597, 506, 381, 316],
    [703, 596, 578, 568, 522, 364, 342],
    [691, 611, 583, 504, 522, 453, 294]
  ],
  [
    [698, 583, 566, 468, 488, 438, 305],
    [648, 637, 613, 500, 421, 388, 263],
    [709, 702, 681, 503, 535, 482, 409]
  ]
]

const toPath = ([start, curve, a, b, c, d, end]) =>
  `M0 0 L0 ${start} Q153.6 ${curve} 307.2 ${a} T614.4 ${b} T921.6 ${c} T1228.8 ${d} T1536 ${end} L1536 0 Z`

const BackgroundAnimation = () => {
  const svgRef = useRef(null)

  //Only animate while on screen, and never for people who prefer less motion
  useEffect(() => {
    const svg = svgRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let onScreen = true

    const update = () => {
      if (onScreen && !reducedMotion.matches) {
        svg.unpauseAnimations()
      } else {
        svg.pauseAnimations()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      update()
    })

    update()
    observer.observe(svg)
    reducedMotion.addEventListener('change', update)
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', update)
    }
  }, [])

  return (
    <div className='background-animation' aria-hidden='true'>
      <svg
        ref={svgRef}
        viewBox='0 0 1536 900'
        preserveAspectRatio='none'
      >
        <linearGradient id='wave-gradient'>
          <stop className='wave-start' offset='0' />
          <stop className='wave-end' offset='1' />
        </linearGradient>
        {WAVES.map((shapes, index) => {
          const paths = shapes.map(toPath)
          return (
            <path key={index} d={paths[0]} fill='url(#wave-gradient)'>
              <animate
                attributeName='d'
                dur={`${DURATION}s`}
                //A negative start staggers the waves so they never move in step
                begin={`${(-DURATION / WAVES.length) * index}s`}
                repeatCount='indefinite'
                calcMode='spline'
                keyTimes='0;0.333;0.667;1'
                keySplines='0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1'
                values={[...paths, paths[0]].join(';')}
              />
            </path>
          )
        })}
      </svg>
    </div>
  )
}

export default BackgroundAnimation
