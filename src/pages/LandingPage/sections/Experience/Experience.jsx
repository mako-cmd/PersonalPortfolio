import { Timeline } from 'antd'
import TimelineLabel from './components/TimelineLabel'
import TimelineChild from './components/TimelineChild'
import TimelineDot from './components/TimelineDot'
import { createContext } from 'react'
import Separator from '../../components/Separator'
import SectionHeader from '../../components/SectionHeader'

const Experience = () => {
  let Context = createContext()
  let itemStyle = {
    fontSize: 'large'
  }
  const timelineItems = [
    {
      icon: <TimelineDot dates='Oct 2017 – Aug 2022' />,
      label: <TimelineLabel link='https://3pc.com.au/' label='3rd Party Containers' />,
      style: itemStyle,
      children: (
        <>
          <TimelineChild
            date='Oct 2017 – Jan 2020'
            name='Forklift Operator'
            description='I operated forklifts in a fast-paced freight forwarding environment. The work covered daily equipment checks, safe material handling, and loading and unloading containers.'
          />
          <TimelineChild
            date='Jan 2020 – Aug 2022'
            name='Team Leader'
            description='I led two crews of three at a client site. I worked with the client to set the requirements for each shift, allocated tasks, ran the weekly safety meetings and invoiced the completed work.'
          />
        </>
      )
    },
    {
      icon: <TimelineDot dates='Aug 2022 – Sep 2022' />,
      label: <TimelineLabel link='https://newcold.com/' label='NewCold' />,
      style: itemStyle,
      children: (
        <>
          <TimelineChild
            date='Aug 2022 – Sep 2022'
            name='Automated Systems Operator (SCADA)'
            description='I kept the automation running in a highly automated cold store by finding and fixing hardware and software faults. When a repair needed a long shutdown, I changed the operating parameters so the rest of the system could keep working.'
          />
        </>
      )
    },
    {
      icon: <TimelineDot dates='Oct 2022 – Dec 2023' />,
      label: <TimelineLabel link='https://mugonat.com/' label='Mugonat Systems' />,
      style: itemStyle,
      children: (
        <>
          <TimelineChild
            date='Oct 2022 – Feb 2023'
            name='Software Engineering Intern'
            description='I joined with no web development experience. By the end of the internship I was building web applications in C# and PHP/Laravel, and I was offered a full-time position.'
          />
          <TimelineChild
            date='Feb 2023 – Dec 2023'
            name='Software Engineer'
            description='I built financial systems, including a microfinance management platform and an ERP. I worked with clients to map their accounting requirements into workflows, then turned those into software. I moved to part-time in March 2023.'
          />
        </>
      )
    },
    {
      icon: <TimelineDot dates='Jun 2023 – Aug 2026' />,
      label: <TimelineLabel link='https://amidata.tech/' label='Amidata' />,
      style: itemStyle,
      children: (
        <>
          <TimelineChild
            date='Jun 2023 – Oct 2024'
            name='Systems Engineer (Contract)'
            description='I managed backup systems for clients and deployed backup software and hardware from Dell, HPE, Pure Storage and Quantum. I wrote PowerShell and Bash tools that automated backup tasks and raised an alert when a backup failed.'
          />
          <TimelineChild
            date='Oct 2024 – Aug 2026'
            name='Systems Engineer'
            description='I looked after a private cloud and provided Level 3 support for infrastructure incidents. I led the move from SolarWinds to a monitoring stack built on Zabbix, Grafana and Prometheus, which saved more than $10,000 a year in licensing. I also automated routine maintenance with Power Automate, scheduled scripts and GitHub Actions.'
          />
        </>
      )
    },
    {
      icon: <TimelineDot dates='Sep 2026 – Present' current />,
      label: <TimelineLabel link='https://dfnce.com/' label='DFNCE' />,
      style: itemStyle,
      children: (
        <>
          <TimelineChild
            date='Sep 2026 – Present'
            name='Technical Engineer'
            description='I work across servers, storage, networks and Microsoft 365 for the clients of a Melbourne managed service provider.'
          />
        </>
      )
    }
  ]

  return (
    <div className='card-wrapper' id='Experience'>
      <div className='card shadow-md'>
        <SectionHeader Title='Work Experience' />
        <div className='card-inner static lg:text-7xl text-3xl  font-extralight overflow-hidden'>
          <Timeline mode='left' items={timelineItems} />
          <div className='flex place-content-center max-h-fit'>
            <i className='timeline-writeup text-lg  font-light text-center flex place-content-center md:place-items-center place-items-start grow'>
              Hover On A Timeline Item To Learn More
            </i>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Experience
