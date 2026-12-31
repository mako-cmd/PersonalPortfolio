import Term from '../../../../../components/Term'

//Green is the job I am in now, orange is a past one
const TimelineDot = ({ dates, current }) => (
  <Term
    className={'timeline-dot' + (current ? ' current' : '')}
    meaning={dates}
    label={(current ? 'Current job, ' : 'Past job, ') + dates}
  />
)

export default TimelineDot
