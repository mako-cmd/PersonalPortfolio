//How one blade reaches its storage, drawn top to bottom so it fits a phone
const Box = ({ x, y, w = 130, label, note }) => (
  <g>
    <rect x={x} y={y} width={w} height='44' rx='8' />
    <text x={x + w / 2} y={note ? y + 19 : y + 27}>
      {label}
    </text>
    {note && (
      <text className='note' x={x + w / 2} y={y + 35}>
        {note}
      </text>
    )}
  </g>
)

const Storage_Paths = () => (
  <figure className='blog-diagram'>
    <figcaption>The four paths from one blade to its storage</figcaption>
    <svg
      viewBox='0 0 340 392'
      role='img'
      aria-label='A blade connects to two chassis switches. Each chassis switch connects to its own core switch with two links. Each core switch connects to both storage controllers, which makes four paths.'
    >
      {/*Side A*/}
      <g className='side-a'>
        <path d='M75 48V116M265 48L85 116' />
        <path d='M70 160V228M80 160V228' />
        <path d='M75 272L145 340' />
      </g>
      {/*Side B*/}
      <g className='side-b'>
        <path d='M265 48V116M75 48L255 116' />
        <path d='M260 160V228M270 160V228' />
        <path d='M265 272L195 340' />
      </g>
      <text className='speed' x='170' y='199'>
        2x 8 Gb each
      </text>
      <text className='speed' x='170' y='294'>
        16 Gb each
      </text>
      <Box x={10} y={4} label='Storage' note='controller 1' />
      <Box x={200} y={4} label='Storage' note='controller 2' />
      <Box x={10} y={116} label='Core switch A' note='zoning here' />
      <Box x={200} y={116} label='Core switch B' note='zoning here' />
      <Box x={10} y={228} label='Chassis switch A' note='access gateway' />
      <Box x={200} y={228} label='Chassis switch B' note='access gateway' />
      <Box x={105} y={340} label='Blade' note='two FC ports' />
    </svg>
  </figure>
)

export default Storage_Paths
