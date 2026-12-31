import PanelItem from '../PanelItem'
import '/src/pages/LandingPage/styles/landing_global.css'
let WebDevelopment = () => {
  return (
    <div className='tab-panel-inner-wrapper '>
      <PanelItem
        imgUrL='helpdesk.webp'
        title='Agentic Helpdesk Tool'
        summary='An AI agent for Salesforce Service Console.'
        description='DFNCE is a start-up with more work than hands, so I built this tool with the help of Claude as a force multiplier. It wraps around Salesforce Service Console, the Salesforce workspace for support tickets. An AI agent built on the Claude API scans the helpdesk, triages new tickets and changes to existing ones, and drafts the next steps: replies, notes and field updates. Nothing it drafts is sent or changed until a person approves it, and the agent learns from the feedback I give it. I can also ask about tickets, or act on one or several at once, in plain language with zero clicks. Built with Node.js, SQLite and plain JS. The picture uses sample data.'
      />
      <PanelItem
        imgUrL='ToDoList.png'
        title='To Do List V1'
        linkToProject='https://makodev-to-do-list-v1.netlify.app/'
        description='This was my first encounter with JS and ReactDOM as well as UI design. It is a simple to do list proof of concept, ready for a backend to plug in.'
      />
      <PanelItem
        color='white'
        imgUrL='panamax.png'
        title='Panamax Loan System'
        linkToProject='https://panamax.mugonat.net'
        description='This was the first major project I was given at Mugonat Systems. The backend for this project is written in Php using the Laravel framework. The frontend is supported by JQuery and VueJS. 
         Unfortunately, due to the nature of this project,
        I am not able to provide direct access to the deployed system.'
      />
      <PanelItem
        color='white'
        imgUrL='natsuite.png'
        title='Natsuite ERP'
        linkToProject='https://natsuite.net/'
        description='This is the flagship project currently at Mugonat Systems. We are developing an ERP system better suited to the African market.
        I have been tasked with delivering the Fixed Assets module of the system. A system of this nature requires strict adherence to 
        business process flows and accounting principles.'
      />
      <PanelItem
        color='white'
        imgUrL='Simple-Frosted.png'
        title='Frosted Login'
        linkToProject='https://frosted-login-template.netlify.app/'
        description='A simple login form with validations powered by plain JS and CSS.'
      />
    </div>
  )
}

export default WebDevelopment
