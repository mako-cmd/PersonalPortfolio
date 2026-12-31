import Blog_Post from '../Blog_Post'
import Term from '../../../components/Term'
import Photos from '../Photos'
import Storage_Paths from './Storage_Paths'

//Client work: keep the employer, sites, hostnames and addresses out of this
const Flex_System = () => {
  return (
    <Blog_Post
      title='Migrating a Production, 150+ VM Cluster from vSphere 7 to vSphere 8 in 10 months :)'
      intro='We moved our VMware cluster to vSphere 8 by upgrading a Lenovo blade chassis we already owned, for about $3,600 in tracked parts.'
      date='December 2026'
      image='/flex-system.webp'
      imageAlt='A Lenovo Flex System chassis with fourteen blade servers'
    >
      <h2>What was the result?</h2>
      <p>
        The cluster now runs vSphere 8 on hardware that was sitting in storage:
      </p>
      <ul>
        <li>Five licensed blades run production, with two warm spares.</li>
        <li>
          An upgraded blade completed about 2.8 times as many operations per
          second as one with the original CPUs in a stress-ng FFT test.
        </li>
        <li>The tracked parts came to $3,584.50, excluding VMware licensing.</li>
        <li>
          All the important virtual machines had moved by the end of June 2026.
        </li>
      </ul>

      <h2>Why did we need to upgrade to ESXi 8 anyway?</h2>
      <p>
        We needed ESXi 8 because our customers were moving to it, and an older
        host cannot run the virtual machines it creates by default. ESXi is the
        VMware software that runs virtual machines on a physical server, and
        vSphere is the suite it belongs to.
      </p>
      <p>
        We protected those customers with Veeam Backup & Replication (VBR). A
        backup is a file, so any storage can hold it. A replica is a
        ready-to-start copy of a virtual machine, so it needs a host that can
        run it. A restored machine has the same requirement.
      </p>
      <p>
        Veeam's rule is that the target host{' '}
        <a href='https://helpcenter.veeam.com/docs/backup/vsphere/replica_limitations.html?ver=120'>
          must support the hardware version of the VM
        </a>
        . The hardware version is the set of virtual hardware a machine is built
        with, and each one has a minimum ESXi release. ESXi 8 introduced version
        20, which ESXi 7 cannot run. Older versions still run on ESXi 8. In
        other words, the target can be newer than the source, but it cannot be
        too old for the machine.
      </p>
      <p>
        Our production cluster ran on an HPE C7000, a chassis that holds several
        blade servers and gives them shared power and networking. Its BL460c
        Gen9 blades had Xeon E5-2660 v3 CPUs and about half a terabyte of RAM.
        That hardware was not officially supported on ESXi 8, so it had to be
        replaced.
      </p>
      <p>
        The existing system was licensed but had no active support, so there was
        no vendor to call if something failed.
      </p>
      <p>
        Broadcom had just changed VMware licensing, so the replacement also had
        to be cheap.
      </p>

      <h2>What was the spare chassis missing?</h2>
      <p>
        We had two Lenovo Flex System chassis in storage, picked up from a
        decommissioning job a few years earlier. I proposed using one of them
        because its ThinkSystem SN550 blades were a newer generation than the
        production blades.
      </p>
      <Photos
        photos={[
          {
            src: '/blog/chassis-spare.webp',
            alt: 'Rear of a Lenovo Flex System chassis on a wooden pallet, showing its fans, power supplies and switches',
            caption: 'The spare chassis from the rear, before it was installed'
          }
        ]}
      />
      <p>
        I audited the old cluster first to establish the load a replacement had
        to carry, then checked the Lenovo hardware against it. I also checked
        Broadcom's compatibility matrix, the official list of hardware that each
        ESXi release supports. It confirmed that both the SN550 v1 and v2 blades
        were officially supported on ESXi 8.
      </p>
      <p>
        The chassis met the minimum requirements for ESXi 8 but needed upgrades
        before it could run production.
      </p>
      <p>
        The chassis fell short on CPU, security, firmware and network. Its storage
        switches were already adequate.
      </p>
      <div className='blog-table wordy'>
        <table>
          <thead>
            <tr>
              <th scope='col'>Area</th>
              <th scope='col'>As found</th>
              <th scope='col'>What production needed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope='row'>CPU</th>
              <td>Two 8-core Xeon Silvers per blade</td>
              <td>16 cores per CPU, with a higher benchmark score than the old blades</td>
            </tr>
            <tr>
              <th scope='row'>Security</th>
              <td>TPM in 1.2 mode</td>
              <td>TPM 2.0 and Secure Boot</td>
            </tr>
            <tr>
              <th scope='row'>Firmware</th>
              <td>Older versions, due for updates</td>
              <td>The same current versions on every blade</td>
            </tr>
            <tr>
              <th scope='row'>Network</th>
              <td>1 Gb switches</td>
              <td>At least 10 Gb, with every blade on two switches</td>
            </tr>
            <tr>
              <th scope='row'>Storage</th>
              <td>Two 16 Gb Fibre Channel switches</td>
              <td>At least 8 Gb to match our core switches, already met</td>
            </tr>
            </tbody>
        </table>
      </div>

      <h2>How was each gap closed?</h2>
      <p>
        The CPUs and network switches were replaced. TPM and firmware needed only
        settings and updates, and the storage switches stayed in place.
      </p>

      <h3>TPM and firmware</h3>
      <p>
        Neither fix needed new parts. A Trusted Platform Module
        (TPM) is a chip that lets a server prove its boot software has not been
        tampered with. The blades shipped with theirs in 1.2 mode, and Lenovo's
        OneCLI tool can switch it to 2.0 remotely. We patched the firmware
        across the blades in one day.
      </p>

      <h3>CPU choice</h3>
      <p>
        The CPUs were the largest gap because of how VMware licenses them.
        VMware charges for at least 16 cores per CPU, and the Xeon Silver 4110
        has 8. Half of the licensed cores would not have existed, and the lower
        throughput per blade would have meant running more blades for the same
        load.
      </p>
      <p>
        The Xeon Gold 6142 had the highest benchmark score on a shortlist that
        met three requirements:
      </p>
      <ul>
        <li>16 cores per CPU, so every licensed core exists.</li>
        <li>A higher benchmark score than the CPUs in the old blades.</li>
        <li>Official support on vSphere 8.</li>
      </ul>
      <div className='blog-table'>
        <table>
          <caption>16-core shortlist with second-hand prices in USD</caption>
          <thead>
            <tr>
              <th scope='col'>CPU</th>
              <th scope='col'>PassMark</th>
              <th scope='col'>TDP</th>
              <th scope='col'>Price</th>
              <th scope='col'>Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>E5-2660 v3, old 10-core</td>
              <td>13,056</td>
              <td>105 W</td>
              <td>Owned</td>
              <td>n/a</td>
            </tr>
            <tr>
              <td>Gold 6130</td>
              <td>21,490</td>
              <td>125 W</td>
              <td>$38</td>
              <td>0.22</td>
            </tr>
            <tr>
              <td>Gold 6130T</td>
              <td>21,804</td>
              <td>125 W</td>
              <td>$114</td>
              <td>0.66</td>
            </tr>
            <tr className='picked'>
              <td>Gold 6142, chosen</td>
              <td>25,490</td>
              <td>150 W</td>
              <td>$122</td>
              <td>0.72</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        PassMark is a general CPU benchmark, and thermal design power (TDP) is
        the heat the cooling has to handle under sustained load. Value combines
        them with price: the dollars paid for each PassMark point per watt, so
        lower is better.
      </p>
      <p>
        I based the choice on this ratio, balanced against the performance the
        cluster needed. The Gold 6130 has the lowest ratio at 0.22. The 6142
        has the highest benchmark score, about 19% above the 6130, and adds 25 W
        per CPU. Its ratio was 0.72 at the listed price and fell to 0.53 at the
        $90 we paid, which is lower than the 6130T.
      </p>

      <h3>CPU stress testing</h3>
      <p>
        The upgraded blades passed a 12-hour stress test with no failures. I
        tested them before production because both the CPUs and the blades were
        second-hand, and the new CPUs have a TDP of 150 W against 85 W for the
        originals. The tests ran stress-ng, a load generator, on openSUSE
        Tumbleweed while I logged CPU temperatures.
      </p>
      <p>
        The first run reached 92°C with lower performance than expected. That
        run used{' '}
        <Term meaning='CPU instructions that process 512 bits of data at once, such as 16 numbers in one step. They speed up heavy maths but draw more power, so the CPU often lowers its clock speed to stay within its power limit.'>
          AVX-512
        </Term>{' '}
        instructions, which process more data per step and draw more power. The
        thermal throttle counters, which record each time a CPU slows down to
        cool off, stayed at zero. The most likely cause is that the blade
        reached its power limit before its temperature limit.
      </p>
      <p>
        Our workloads make little use of AVX-512, so I switched to a more
        representative test for the 12-hour run. CPU temperature held at around
        80°C on the blade I graphed.
      </p>
      <figure className='blog-bars'>
        <figcaption>
          stress-ng FFT throughput per blade in operations per second, higher is better
        </figcaption>
        <div>
          <span>Before: 2x Xeon Silver 4110</span>
          <span>22,331</span>
        </div>
        <span className='bar' style={{ width: '36.2%' }} />
        <div>
          <span>After: 2x Xeon Gold 6142</span>
          <span>61,618</span>
        </div>
        <span className='bar after' style={{ width: '100%' }} />
      </figure>
      <p>
        The upgraded blade completed about 2.8 times as many operations per
        second as the same model with its original CPUs. The original CPUs were
        tested for 4 hours and the new ones for 12.
      </p>

      <h3>Network</h3>
      <p>
        The network needed at least 10 Gb. The chassis came with 1 Gb switches,
        and virtual machine traffic, replication and vMotion would all have
        shared those links. vMotion moves a running virtual machine from one
        host to another, so its duration depends on network throughput. At full
        line rate, 27 TB takes about 60 hours over 1 Gb and about 6 hours over
        10 Gb. I chose 40 Gb switches because they were affordable at $969 each
        and leave capacity for a faster core network later.
      </p>
      <p>
        Every blade connects to two chassis switches, so it stays online if one
        switch fails. The switches run at 40 Gb and our core network, the
        central switches everything connects through, runs at 10 Gb. Adapters
        let the 40 Gb ports take 10 Gb connections, so the core hardware did not
        change.
      </p>
      <ul>
        <li>Each blade has one 10 Gb link to each chassis switch.</li>
        <li>
          Each chassis switch connects to the core over a{' '}
          <Term meaning='Several network links grouped so they act as one. The group has their combined capacity, and it keeps working if one link fails.'>
            port channel
          </Term>{' '}
          of two 10 Gb links. That gives 20 Gb per switch and 40 Gb for the
          chassis.
        </li>
        <li>
          Management, vMotion and virtual machine traffic use separate virtual
          LANs (VLANs), which keep them isolated on the same cables.
        </li>
      </ul>
      <p>
        The chassis switches only forward traffic between the blades and the
        core. Routing stays on the existing equipment, so there is one place to
        manage it. We configured the core side and ran the cables in advance,
        which left connecting and labelling for installation day.
      </p>

      <h3>Storage</h3>
      <p>
        Each blade has four paths to shared storage, so a single failed port or
        switch does not cut it off. The virtual machines' disks live on that
        storage, and a blade that loses every path can no longer run them. The
        connection uses Fibre Channel, a network dedicated to storage traffic.
      </p>
      <p>
        The chassis came with two 16 Gb Fibre Channel switches running Fabric OS
        (FOS), Brocade's switch operating system. They were already adequate, so
        we kept them. They run in{' '}
        <Term meaning='A mode where a Fibre Channel switch passes its servers through to the main switches without joining the storage network as another full switch.'>
          access gateway
        </Term>{' '}
        mode, which passes each blade's connection through to our existing core
        switches. The core switches handle all the zoning, the rules that decide
        which servers can see which storage. Keeping those rules in one place
        makes them simpler to manage and troubleshoot.
      </p>
      <Storage_Paths />
      <p>
        Sides A and B share no switches. If a port, a chassis switch or a core
        switch fails, the blade keeps the two paths on the other side. We
        confirmed that every host could see all four paths before moving any
        machines.
      </p>
      <p>
        Throughput is limited to 8 Gb per port because that is the maximum the
        core switches support. The chassis has four links to the core, so its
        total is 32 Gb. The chassis switches support 16 Gb and can use it if the
        core is upgraded.
      </p>

      <h2>How was production moved across?</h2>
      <p>
        The design has five licensed blades and two warm spares. A warm spare is
        upgraded and ready to take over from a failed blade. The spares stay
        unlicensed while they wait, so they add no licence fees.
      </p>
      <p>
        The team reviewed the design in November 2025. After that we racked,
        cabled and powered on the chassis.
      </p>
      <Photos
        photos={[
          {
            src: '/blog/chassis-wrapped.webp',
            alt: 'Boxes strapped and wrapped in clear film on a wooden pallet',
            caption: 'The hardware wrapped for transport'
          },
          {
            src: '/blog/chassis-unpacked.webp',
            alt: 'The chassis on foam packing, seen from the rear',
            caption: 'The chassis unpacked'
          },
          {
            src: '/blog/rack-front.webp',
            alt: 'Front of the chassis in a rack, with six powered-on blades in the lower slots and blank panels above',
            caption: 'In the rack with six blades powered on. The second warm spare was delivered later.'
          },
          {
            src: '/blog/rack-rear.webp',
            alt: 'Rear of the chassis in a rack, with power, fibre and network cables connected',
            caption: 'The rear, with power, fibre and network connected'
          }
        ]}
      />

      <h3>ESXi and vCenter</h3>
      <p>
        Every blade got the same ESXi 8 configuration, so a virtual machine can
        run on any of them:
      </p>
      <ul>
        <li>
          TPM 2.0 and Secure Boot, which only allows signed boot software,
          enabled before the install.
        </li>
        <li>Separate network interfaces for management and vMotion.</li>
        <li>
          A virtual switch with one uplink to each chassis switch, and a port
          group for each VLAN.
        </li>
        <li>Shared storage attached, with all four paths visible.</li>
      </ul>
      <p>
        The hosts then joined a new vCenter 8, the server that manages them as
        one cluster. The final checks covered TPM and Secure Boot status,
        network access on every interface, storage access and a test vMotion.
      </p>
      <p>
        vCenter failed after its IP address changed, and its rebuild stalled.
        Once it was working again, we added the hosts back by hostname.
      </p>

      <h3>Virtual machines</h3>
      <p>
        The virtual machines moved with vMotion, and all the important ones were
        on the new cluster by the end of June 2026. One set held about 27 TB,
        and limited free storage left little room to rearrange it.
      </p>

      <h3>Veeam</h3>
      <p>Veeam has four components that depend on the cluster:</p>
      <ul>
        <li>
          The VBR server schedules and runs the jobs. It needs the new vCenter
          added before it can send work there.
        </li>
        <li>
          The proxy reads and writes the backup data, so its connection to the
          new storage affects how long each job takes.
        </li>
        <li>
          The existing replicas are the customer machines held on our side.
          Veeam sees a replica on a new vCenter as a different machine. Each job
          has to be mapped to its existing replica, because an unmapped job
          copies the whole machine again.
        </li>
        <li>
          The network extension appliances are small virtual machines that
          connect replicas to the customer's network during a failover.
        </li>
      </ul>
      <p>
        We delayed shutting down the old cluster in July 2026 because one
        network extension appliance was still on it. The shutdown was cleared
        once we confirmed that every appliance was on the new vCenter. The C7000
        is now out of production.
      </p>

      <h2>What did the parts cost?</h2>
      <p>
        The parts I tracked came to $3,584.50. VMware licensing is separate.
      </p>
      <div className='blog-table'>
        <table>
          <caption>Parts</caption>
          <thead>
            <tr>
              <th scope='col'>Part</th>
              <th scope='col'>Qty</th>
              <th scope='col'>Each</th>
              <th scope='col'>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Xeon Gold 6142</td>
              <td>12</td>
              <td>$90</td>
              <td>$1,080</td>
            </tr>
            <tr>
              <td>40 Gb chassis switch</td>
              <td>2</td>
              <td>$969</td>
              <td>$1,938</td>
            </tr>
            <tr>
              <td>QSFP to SFP adapter</td>
              <td>5</td>
              <td>$113.30</td>
              <td>$566.50</td>
            </tr>
            <tr className='picked'>
              <td>Total</td>
              <td></td>
              <td></td>
              <td>$3,584.50</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What about running cost?</h2>
      <p>
        Running cost was mostly left out of the decision. The business needed
        ESXi 8 urgently and for little to no money, so the upfront price came
        first.
      </p>
      <p>
        This is older, used hardware, so I did not expect low power use to be
        one of its strengths. The 6142 has a TDP of 150 W, against 105 W for the
        CPUs in the old blades. TDP counted only as part of the value ratio used
        to compare the CPUs. A project with more time and budget
        should take power and cooling into account when choosing hardware,
        because running cost is a significant factor over the life of a cluster.
      </p>

      <h2>What would I reuse on the next migration?</h2>
      <p>
        Check the hardware already in storage before buying a replacement. The
        largest gap in this chassis closed with CPUs that cost $90 each.
      </p>
      <p>
        Read the licensing rules before comparing hardware. The 16-core minimum
        ruled out the original CPUs and set the main requirement for the
        shortlist.
      </p>
    </Blog_Post>
  )
}

export default Flex_System
