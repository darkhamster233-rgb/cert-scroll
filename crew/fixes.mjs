// Corrections from the Skeptic's review. null = dropped.
export default {
'w5.3-249':{q:'If the whole picture looks too orange or yellow, check the [night light] setting in the OS.'},
'w5.5-267':{q:'A 169.254 address means the PC could not reach a [DHCP] server.'},
'd3-23':null,   // same question as mock exam card d45-52
'd45-33':null,  // gave away mock exam card d3-33
'w3.6-169':{q:'M.2 slots'},
'w5.4-258':{pair:['Charging port is physically broken','Replace the port, or the board it is soldered to']},
'w2.5-79':{q:'Match each PoE standard to its usual exam wattage.',p:[['PoE','15.4 W'],['PoE+','25.5 W'],['PoE++ Type 3','51 W'],['PoE++ Type 4','71.3 W']],w:'15.4 W is measured at the switch port. The other three are what the device can receive.'},
'w5.1-231':{w:'Any two of Safe Mode, Roll Back Driver or System Restore.'},
'q5-3':{w:'Safe Mode loads only basic drivers, so you can get in and use Roll Back Driver or System Restore. You can also reseat hardware and run diagnostics.'},
'q5-12':{w:'An LCD has a fixed pixel count and looks best at native resolution. If you must change it, pick one that divides evenly into native, such as 1080p on a 4K screen.'},
'q2-3':{w:'Ports 0-1,023 are the well-known ports services usually listen on. Clients pick temporary (ephemeral) ports from the higher numbers, though some services, like RDP on 3389, listen up there too.'},
'd12-55':{w:'PoE supplies at most 15.4 watts at the switch port, so it falls short. PoE+ gives a device up to 25.5 watts, and PoE++ is more than this one needs.'},
'q4-10':{w:"In VDI, apps run on a remote server and the client needs a minimal OS. It depends heavily on the network. When a cloud provider hosts it, it's called DaaS."},
'q1-15':{w:'3G improved over time and gave enough bandwidth (several Mbit/s) for those features.'},
'q2-16':{w:"DKIM signs outgoing mail. SPF lists authorized sending servers. DMARC tells receivers what to do with mail when neither check passes for the sender's domain."}
};
