import PanelItem from '../PanelItem'

//Client work: keep names, sites, addresses and findings out of these
let IT = () => {
  return (
    <div className='tab-panel-inner-wrapper '>
      <PanelItem
        imgUrL='flex-system.webp'
        title='vSphere 7 to 8 Migration'
        summary='150+ VMs moved to a blade chassis we already owned.'
        description='Our production cluster of 150+ virtual machines had to move from vSphere 7 to vSphere 8, and its blade servers were not officially supported on the new version. I suggested reusing an older Lenovo Flex System chassis we already had in storage. After a reluctant go-ahead, I spearheaded the hardware work from discovery and build through to testing and deployment. The total cost of the upgrade was about $3,600, excluding the Broadcom tax, and the whole project took 10 months.'
        linkToPost='/blog/flex-system'
      />
    </div>
  )
}

export default IT
