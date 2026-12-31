import PanelItem from '../PanelItem'

//Client work: keep names, sites, addresses and findings out of these
let IT = () => {
  return (
    <div className='tab-panel-inner-wrapper '>
      <PanelItem
        imgUrL='flex-system.webp'
        title='vSphere 7 to 8 Migration'
        summary='150+ VMs moved to a blade chassis we already owned.'
        description='We moved a production cluster of 150+ virtual machines from vSphere 7 to vSphere 8 in 10 months. The old blade servers were not officially supported on ESXi 8, the VMware software that runs the virtual machines, so I proposed upgrading a Lenovo Flex System chassis we already had in storage. I selected new CPUs, stress tested the blades and helped move production across. In testing, an upgraded blade completed about 2.8 times as many operations per second as one with the original CPUs. The tracked parts came to about $3,600.'
        linkToPost='/blog/flex-system'
      />
    </div>
  )
}

export default IT
